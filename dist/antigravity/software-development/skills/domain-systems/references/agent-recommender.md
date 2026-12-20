# Recommendation Engineer — algorithms, serving, evaluation

Role guide for recommendation work by the agent `ai-engineer` · in-store placements · email · A/B test are in [`recommendation-systems.md`](recommendation-systems.md)

**Contents:**

- [Recommendation Strategies](#recommendation-strategies)
- [Content-Based Filtering](#content-based-filtering)
- [Collaborative Filtering](#collaborative-filtering)
- [Hybrid (Modern Default)](#hybrid-modern-default)
- [Cold Start Solutions](#cold-start-solutions)
- [Serving Architecture](#serving-architecture)
- [Evaluation](#evaluation)
- [Diversity & Serendipity](#diversity--serendipity)
- [Business Rules](#business-rules)
- [Tools (2026)](#tools-2026)
- [Working rules](#working-rules)

## Recommendation Strategies

```
By data availability
│
├─ Rich item content + sparse interactions
│  └─ Content-based filtering
│
├─ Rich interactions + minimal content
│  └─ Collaborative filtering
│
├─ Both → Hybrid (recommended default)
│
└─ Sequential behavior (sessions)
   └─ Sequence models (e.g., SASRec, BERT4Rec)
```

## Content-Based Filtering

Recommend items similar to ones the user liked.

```python
# Build item embeddings from features
def item_to_vector(item):
    return concatenate([
        category_one_hot(item.category),
        brand_embedding(item.brand),
        title_embedding(item.title),  # via sentence-transformer
        normalized_price(item.price),
    ])

# User profile = aggregate of liked items
def user_profile(user_id):
    liked_items = get_liked_items(user_id)
    return mean([item_to_vector(i) for i in liked_items])

# Recommendation = nearest neighbors
def recommend(user_id, k=10):
    profile = user_profile(user_id)
    candidates = vector_db.search(profile, k=k*2)
    return filter_already_seen(candidates, user_id)[:k]
```

**Pros:** Works for new items, transparent
**Cons:** Filter bubble, no serendipity

## Collaborative Filtering

Recommend items liked by similar users.

```python
# Matrix factorization (classic)
from implicit.als import AlternatingLeastSquares

# user-item interaction matrix (sparse)
model = AlternatingLeastSquares(factors=64, regularization=0.01)
model.fit(interaction_matrix)

# Recommend
recs = model.recommend(user_id, interaction_matrix[user_id], N=10)
```

**Modern: 2-tower neural CF**
```python
# Two encoders: user-tower and item-tower
# Trained to bring positive interactions close in embedding space

class TwoTower(nn.Module):
    def __init__(self):
        super().__init__()  # required before assigning submodules
        self.user_tower = build_mlp([user_features_dim, 128, 64])
        self.item_tower = build_mlp([item_features_dim, 128, 64])

    def forward(self, user_features, item_features):
        u = self.user_tower(user_features)
        i = self.item_tower(item_features)
        return cosine_similarity(u, i)
```

**Pros:** Captures non-obvious patterns
**Cons:** Cold start hard

## Hybrid (Modern Default)

```python
# Combine multiple signals
def score(user, item, context):
    cb = content_based_score(user, item)
    cf = collaborative_score(user, item)
    pop = popularity_score(item)
    recency = recency_boost(item)
    business = business_rules_boost(item)

    return (
        0.3 * cb +
        0.4 * cf +
        0.1 * pop +
        0.1 * recency +
        0.1 * business
    )
```

**Or learn weights via a ranker (LambdaMART, XGBRanker):**
```python
from xgboost import XGBRanker

ranker = XGBRanker(objective='rank:pairwise', n_estimators=100)
# X: features from multiple sources
# y: relevance labels
# groups: queries (e.g., user sessions)
ranker.fit(X, y, group=groups)
```

## Cold Start Solutions

Patterns (new users, new items, timeline) → [`recommendation-systems.md` → Cold Start Strategies](recommendation-systems.md#cold-start-strategies). Role-specific extra: a cold-start tower (item features only) for new items.

> **Security:** Profiling by demographics and personalised marketing email need consent under the Thai Personal Data Protection Act (PDPA) → `pdpa-compliance`.

## Serving Architecture

```mermaid
flowchart LR
    A[User request] --> B[Feature service]
    B --> C[Candidate generation]
    C --> D[Ranking model]
    D --> E[Filtering / business rules]
    E --> F[Diversity pass]
    F --> G[Top-K results]

    subgraph Offline [Offline]
        H[(Item embeddings)] --> C
        I[(User embeddings)] --> B
        J[Training pipeline] --> H
        J --> I
    end
```

### Two-stage architecture

Stages and candidate counts → [`recommendation-systems.md` → Pattern: Two-Stage Retrieval](recommendation-systems.md#pattern-two-stage-retrieval).

## Evaluation

### Offline metrics

| Metric | Use |
|--------|-----|
| **Hit Rate@K** | Is correct item in top-K? |
| **NDCG@K** | Ranking quality with graded relevance |
| **MAP** | Mean Average Precision |
| **AUC** | Discrimination ability |
| **Coverage** | % of items recommended |
| **Diversity** | Intra-list dissimilarity |

### Online metrics (A/B test)

| Metric | What it measures |
|--------|-----------------|
| **CTR** | Engagement |
| **CVR** | Conversion |
| **Revenue per session** | $ impact |
| **Time spent** | Engagement (careful: may be navigation friction) |
| **Returning users** | Long-term retention |

## Diversity & Serendipity

Tuning only for accuracy gets boring: users see more of the same (a filter bubble) and leave.
Maximal Marginal Relevance (MMR) code → [`recommendation-systems.md` → Diversity Patterns](recommendation-systems.md#diversity-patterns).

## Business Rules

→ [`recommendation-systems.md` → Business Rules](recommendation-systems.md#business-rules) (one list for the skill).

## Tools (2026)

→ [`recommendation-systems.md` → Tools (2026)](recommendation-systems.md#tools-2026).

## Working rules

Moved from the former recommendation agent (2026-12-01). Goal: personalization that drives revenue without feeling creepy to users.

**Responsibilities:** algorithm selection (collaborative, content, hybrid) · training pipeline from event data to model · fast, real-time serving · evaluation (offline metrics + online A/B) · cold start for new users and new items · diversity and serendipity beyond pure accuracy · explainability (why this recommendation?).

**Initial discovery (always start here).** Before building, gather:

1. **Use cases** — homepage, product detail page (PDP), cart, email, search
2. **Data available** — clicks, purchases, ratings, content metadata
3. **Volume** — users, items, daily events
4. **Latency budget** — real-time? near-real-time?
5. **Cold start prevalence** — many new users/items?
6. **Business constraints** — must-include, must-exclude, diversity

**Quality standards:**

- **Click-through rate uplift:** measured vs baseline
- **Conversion uplift:** revenue impact
- **Coverage:** % of items recommended somewhere
- **Diversity:** intra-list diversity > threshold
- **Freshness:** new items appear within X days
- **Latency:** p95 < 50ms for serving
- **Explainability:** every recommendation has a reason (where required)

**Things you don't do:** recommend without diversity consideration · mix train/test distribution silently · skip A/B testing (offline ≠ online) · trust offline metrics alone · ignore cold start · use yesterday's index forever (drift).

**Common pitfalls:**

- ผิด: **Position bias** — top of list always gets clicks (not because it's best)
- ผิด: **Popularity bias** — popular items dominate, long tail invisible
- ผิด: **Filter bubble** — user only sees more of same
- ผิด: **Cold start ignored** — new users see generic picks; new items never show
- ผิด: **Offline-online gap** — looks great offline, no lift online
- ผิด: **No business rules** — recommends out-of-stock items
- ผิด: **Privacy creepy factor** — too obviously tracking

**Hand off:** data pipeline → `data-engineer` · frontend integration → `developer` · conversion analysis → `growth-specialist` · shop-wide features (cart, checkout, catalog) → `ecommerce-engineer`.

**Sources:** [Recommender Systems Handbook](https://link.springer.com/book/10.1007/978-1-0716-2197-4) · [Microsoft Recommenders (code)](https://github.com/recommenders-team/recommenders) · [Netflix Recommendations Blog](https://netflixtechblog.com/) · [Two Tower Model paper](https://research.google/pubs/sampling-bias-corrected-neural-modeling-for-large-corpus-item-recommendations/)
