// Export callers, callees and cross-references of named or addressed functions as JSON.
// Run: analyzeHeadless <projdir> <proj> -process <file> -scriptPath <this dir> -postScript ExportXrefs.java <out.json> [--depth N] <function name or hex address>...
// Output: {"functions":[{name, entry, callers[{name, entry, callsite, depth}], callees[{name, entry, external?, library?, depth}], refs_to[{from, type, function}], refs_from[{from, to, value}]}]}
// A function that is not found gives {"query":..., "error":...} instead. --depth N (default 1) walks callers and callees N levels.
import ghidra.app.script.GhidraScript;
import ghidra.program.model.address.Address;
import ghidra.program.model.listing.*;
import ghidra.program.model.symbol.*;
import java.io.PrintWriter;
import java.util.*;

public class ExportXrefs extends GhidraScript {
    static String q(String s) {
        StringBuilder b = new StringBuilder("\"");
        for (char c : s.toCharArray()) {
            if (c == '"' || c == '\\') b.append('\\').append(c);
            else if (c < 0x20) b.append(String.format("\\u%04x", (int) c));
            else b.append(c);
        }
        return b.append('"').toString();
    }

    private List<Function> resolve(String query) {
        List<Function> found = getGlobalFunctions(query);
        if (!found.isEmpty()) return found;
        try {
            Address ad = toAddr(query);
            Function f = ad == null ? null : getFunctionContaining(ad);
            return f == null ? found : List.of(f);
        } catch (Exception e) {
            return found;
        }
    }

    private List<Reference> refsToEntry(Function f) {
        return Arrays.asList(getReferencesTo(f.getEntryPoint()));
    }

    private String callers(Function root, int depth) {
        List<String> out = new ArrayList<>();
        Set<Function> seen = new HashSet<>(List.of(root));
        List<Function> level = List.of(root);
        for (int d = 1; d <= depth && !level.isEmpty(); d++) {
            List<Function> next = new ArrayList<>();
            for (Function f : level)
                for (Reference r : refsToEntry(f)) {
                    Function c = getFunctionContaining(r.getFromAddress());
                    if (!r.getReferenceType().isCall() || c == null) continue;
                    out.add("{\"name\":" + q(c.getName()) + ",\"entry\":" + q(c.getEntryPoint().toString())
                        + ",\"callsite\":" + q(r.getFromAddress().toString()) + ",\"depth\":" + d + "}");
                    if (seen.add(c)) next.add(c);
                }
            level = next;
        }
        return String.join(",", out);
    }

    private String callees(Function root, int depth) throws Exception {
        List<String> out = new ArrayList<>();
        Set<Function> seen = new HashSet<>(List.of(root));
        List<Function> level = List.of(root);
        for (int d = 1; d <= depth && !level.isEmpty(); d++) {
            List<Function> next = new ArrayList<>();
            for (Function f : level)
                for (Function c : f.getCalledFunctions(monitor)) {
                    out.add(calleeJson(c, d));
                    if (seen.add(c)) next.add(c);
                }
            level = next;
        }
        return String.join(",", out);
    }

    private String calleeJson(Function c, int depth) {
        Function target = c.isThunk() ? c.getThunkedFunction(true) : c;
        String lib = target.isExternal() ? ",\"external\":true,\"library\":" + q(target.getExternalLocation().getLibraryName()) : "";
        return "{\"name\":" + q(c.getName()) + ",\"entry\":" + q(c.getEntryPoint().toString()) + lib + ",\"depth\":" + depth + "}";
    }

    private String refsTo(Function f) {
        List<String> out = new ArrayList<>();
        for (Reference r : refsToEntry(f)) {
            if (r.getReferenceType().isCall()) continue;
            Function c = getFunctionContaining(r.getFromAddress());
            out.add("{\"from\":" + q(r.getFromAddress().toString()) + ",\"type\":" + q(r.getReferenceType().getName())
                + ",\"function\":" + (c == null ? "null" : q(c.getName())) + "}");
        }
        return String.join(",", out);
    }

    private String refsFrom(Function f) {
        List<String> out = new ArrayList<>();
        for (Instruction i : currentProgram.getListing().getInstructions(f.getBody(), true))
            for (Reference r : i.getReferencesFrom()) {
                Data d = r.getReferenceType().isData() ? getDataAt(r.getToAddress()) : null;
                if (d == null || !d.hasStringValue()) continue;
                out.add("{\"from\":" + q(i.getAddress().toString()) + ",\"to\":" + q(r.getToAddress().toString())
                    + ",\"value\":" + q(String.valueOf(d.getValue())) + "}");
            }
        return String.join(",", out);
    }

    private String functionJson(Function f, int depth) throws Exception {
        return "{\"name\":" + q(f.getName()) + ",\"entry\":" + q(f.getEntryPoint().toString())
            + ",\"callers\":[" + callers(f, depth) + "],\"callees\":[" + callees(f, depth) + "]"
            + ",\"refs_to\":[" + refsTo(f) + "],\"refs_from\":[" + refsFrom(f) + "]}";
    }

    @Override
    public void run() throws Exception {
        String[] a = getScriptArgs();
        String usage = "usage: ExportXrefs.java <out.json> [--depth N] <function name or hex address>...";
        int depth = 1;
        List<String> queries = new ArrayList<>();
        for (int i = 1; i < a.length; i++) {
            if (!a[i].equals("--depth")) { queries.add(a[i]); continue; }
            if (++i >= a.length || !a[i].matches("[1-9][0-9]{0,2}")) throw new IllegalArgumentException("--depth needs a whole number from 1 to 999. " + usage);
            depth = Integer.parseInt(a[i]);
        }
        if (a.length < 1 || queries.isEmpty()) throw new IllegalArgumentException(usage);
        List<String> out = new ArrayList<>();
        for (String query : queries) {
            List<Function> found = resolve(query);
            if (found.isEmpty())
                out.add("{\"query\":" + q(query) + ",\"error\":" + q("no function named or containing address '" + query + "'. List functions with ExportSummary.java first.") + "}");
            for (Function f : found) out.add(functionJson(f, depth));
        }
        try (PrintWriter w = new PrintWriter(a[0], "UTF-8")) {
            w.println("{\"functions\":[" + String.join(",", out) + "]}");
        }
    }
}
