import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { MenuItem, MenuItemInput, Order, OrderInput } from "../types";

function useBackendActor() {
  return useActor(createActor);
}

export function useMenuItems() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: async () => {
      if (!actor) return [];
      const items = await (
        actor as unknown as {
          getMenuItems: () => Promise<MenuItem[]>;
        }
      ).getMenuItems();
      return items;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useOrders() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      const orders = await (
        actor as unknown as {
          getOrders: () => Promise<Order[]>;
        }
      ).getOrders();
      return orders;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return (
        actor as unknown as {
          isAdmin: () => Promise<boolean>;
        }
      ).isAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMutations() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  const addMenuItem = useMutation({
    mutationFn: async (input: MenuItemInput) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          addMenuItem: (input: MenuItemInput) => Promise<MenuItem>;
        }
      ).addMenuItem(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menuItems"] });
    },
  });

  const updateMenuItem = useMutation({
    mutationFn: async ({ id, input }: { id: bigint; input: MenuItemInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          updateMenuItem: (
            id: bigint,
            input: MenuItemInput,
          ) => Promise<boolean>;
        }
      ).updateMenuItem(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menuItems"] });
    },
  });

  const deleteMenuItem = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          deleteMenuItem: (id: bigint) => Promise<boolean>;
        }
      ).deleteMenuItem(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menuItems"] });
    },
  });

  const submitOrder = useMutation({
    mutationFn: async (input: OrderInput) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          submitOrder: (input: OrderInput) => Promise<Order>;
        }
      ).submitOrder(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  const setAdmin = useMutation({
    mutationFn: async (principal: string) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          setAdmin: (principal: string) => Promise<boolean>;
        }
      ).setAdmin(principal);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["isAdmin"] });
    },
  });

  return { addMenuItem, updateMenuItem, deleteMenuItem, submitOrder, setAdmin };
}
