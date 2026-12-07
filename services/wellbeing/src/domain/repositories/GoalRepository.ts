import { Action } from "../entities/Action.js";
import { Goal, GoalStatus } from "../entities/Goal.js";

export interface GoalRepository {
  // Guarda el objetivo junto con sus acciones iniciales (de forma atómica)
  save(goal: Goal): Promise<Goal>;
  findByUserId(userId: number): Promise<Goal[]>;
  // Devuelve null si el objetivo no existe o no pertenece al usuario
  findByIdAndUserId(id: number, userId: number): Promise<Goal | null>;
  // Guarda la acción y el nuevo estado del objetivo en una sola transacción
  addAction(
    goalId: number,
    action: Action,
    goalStatus: GoalStatus,
  ): Promise<Action>;
  // Guarda el cumplimiento y el nuevo estado del objetivo en una sola transacción.
  // Lanza ActionAlreadyCompletedError si ya existe un cumplimiento para esa acción y fecha
  addCompletion(
    goalId: number,
    actionId: number,
    completedOn: string,
    goalStatus: GoalStatus,
  ): Promise<void>;
}