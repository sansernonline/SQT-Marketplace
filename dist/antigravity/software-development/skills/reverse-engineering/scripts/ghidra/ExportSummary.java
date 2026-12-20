// Export a stable JSON summary of the open program.
// Run: analyzeHeadless <projdir> <proj> -import <file> -scriptPath <this dir> -postScript ExportSummary.java <out.json> [<hex address of a function>]
// Output keys: functions (name, entry, size) · imports (library, name) · strings (address, value, refs) · pseudoC (only if an address is given)
import ghidra.app.script.GhidraScript;
import ghidra.app.decompiler.DecompInterface;
import ghidra.program.model.address.Address;
import ghidra.program.model.listing.*;
import ghidra.program.model.symbol.*;
import java.io.PrintWriter;
import java.util.*;

public class ExportSummary extends GhidraScript {
    static String q(String s) {
        StringBuilder b = new StringBuilder("\"");
        for (char c : s.toCharArray()) {
            if (c == '"' || c == '\\') b.append('\\').append(c);
            else if (c < 0x20) b.append(String.format("\\u%04x", (int) c));
            else b.append(c);
        }
        return b.append('"').toString();
    }

    @Override
    public void run() throws Exception {
        String[] a = getScriptArgs();
        if (a.length < 1) throw new IllegalArgumentException("usage: ExportSummary.java <out.json> [<function address>]");
        List<String> fn = new ArrayList<>(), im = new ArrayList<>(), st = new ArrayList<>();
        for (Function f : currentProgram.getFunctionManager().getFunctions(true))
            fn.add("{\"name\":" + q(f.getName()) + ",\"entry\":" + q(f.getEntryPoint().toString()) + ",\"size\":" + f.getBody().getNumAddresses() + "}");
        for (Symbol s : currentProgram.getSymbolTable().getExternalSymbols())
            im.add("{\"library\":" + q(s.getParentNamespace().getName()) + ",\"name\":" + q(s.getName()) + "}");
        for (Data d : currentProgram.getListing().getDefinedData(true)) {
            if (!d.hasStringValue()) continue;
            Set<String> refs = new TreeSet<>();
            for (Reference r : getReferencesTo(d.getAddress())) {
                Function f = getFunctionContaining(r.getFromAddress());
                if (f != null) refs.add(f.getName());
            }
            StringBuilder rs = new StringBuilder();
            for (String r : refs) rs.append(rs.length() > 0 ? "," : "").append(q(r));
            st.add("{\"address\":" + q(d.getAddress().toString()) + ",\"value\":" + q(String.valueOf(d.getValue())) + ",\"refs\":[" + rs + "]}");
        }
        String pc = "";
        if (a.length > 1) {
            Address ad = toAddr(a[1]);
            Function f = getFunctionAt(ad);
            if (f == null) throw new IllegalArgumentException("no function at " + a[1]);
            DecompInterface di = new DecompInterface();
            try {
                di.openProgram(currentProgram);
                pc = ",\"pseudoC\":{\"address\":" + q(a[1]) + ",\"code\":" + q(di.decompileFunction(f, 60, monitor).getDecompiledFunction().getC()) + "}";
            } finally {
                di.dispose();
            }
        }
        try (PrintWriter w = new PrintWriter(a[0], "UTF-8")) {
            w.println("{\"functions\":[" + String.join(",", fn) + "],\"imports\":[" + String.join(",", im) + "],\"strings\":[" + String.join(",", st) + "]" + pc + "}");
        }
    }
}
