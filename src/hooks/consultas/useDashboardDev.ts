import { useQuery } from "@tanstack/react-query";
import { buscarDadosDashboardDev } from "@/servicos/dashboard.service";

export function useDashboardDev(usuarioId?: string) {
  return useQuery({
    queryKey: ["dashboard-dev", usuarioId ?? "padrao"],
    queryFn: () => buscarDadosDashboardDev(usuarioId ?? "padrao"),
    staleTime: 2 * 60 * 1000,
  });
}
