import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { subAgentService } from "../services/subAgentService";
import type { CreateSubAgentInput, UpdateSubAgentInput } from "../types/subAgent.types";

const key = ["sub-agents"] as const;
export const useSubAgents = () => useQuery({ queryKey: key, queryFn: subAgentService.list });
export const useSubAgent = (id: number) => useQuery({ queryKey: [...key, id], queryFn: () => subAgentService.get(id), enabled: Number.isSafeInteger(id) && id > 0 });
export const useCreateSubAgent = () => {
  const client = useQueryClient();
  return useMutation({ mutationFn: (input: CreateSubAgentInput) => subAgentService.create(input), onSuccess: () => { client.invalidateQueries({ queryKey: key }); toast.success("Sub-agent created"); }, onError: (error: Error) => toast.error(error.message) });
};
export const useUpdateSubAgent = () => {
  const client = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: UpdateSubAgentInput }) => subAgentService.update(id, data), onSuccess: (agent) => { client.invalidateQueries({ queryKey: key }); client.invalidateQueries({ queryKey: [...key, agent.id] }); toast.success("Sub-agent updated"); }, onError: (error: Error) => toast.error(error.message) });
};
export const useDeleteSubAgent = () => {
  const client = useQueryClient();
  return useMutation({ mutationFn: (id: number) => subAgentService.remove(id), onSuccess: () => { client.invalidateQueries({ queryKey: key }); toast.success("Sub-agent deleted"); }, onError: (error: Error) => toast.error(error.message) });
};
