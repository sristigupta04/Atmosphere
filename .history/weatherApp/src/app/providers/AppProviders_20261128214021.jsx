cat > src/app/providers/AppProviders.jsx <<'EOF'
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "../../core/cache/queryClient";

function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

export default AppProviders;
EOF