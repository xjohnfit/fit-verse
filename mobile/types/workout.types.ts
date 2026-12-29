// Workout Types for Mobile

import { WorkoutTemplate } from '@/slices/workoutTemplateApiSlice';
import { WorkoutTemplateFolder } from '@/slices/workoutTemplateFolderApiSlice';

// Exercise types
interface Exercise {
    id: string;
    name: string;
    description: string;
    instructions: string[];
    image?: string;
    category: string;
}

// Workout set
export interface WorkoutSet {
    id: string;
    setNumber: number;
    completed: boolean;
    weight?: number;
    reps?: number;
    restTimeRemaining?: number;
}

// Workout exercise
export interface WorkoutExercise extends Exercise {
    sets: WorkoutSet[];
}

// Color preset
export interface ColorPreset {
    name: string;
    value: string;
}

// Export types from slices
export type { WorkoutTemplate, WorkoutTemplateFolder };
