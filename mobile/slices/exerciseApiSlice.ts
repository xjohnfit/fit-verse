import { apiSlice } from './apiSlice';

const EXERCISES_URL = '/exercises';

export interface Exercise {
    id: string;
    name: string;
    description: string;
    instructions: string;
    image: string;
    category: string;
    createdAt?: Date;
    updatedAt?: Date;
}

// MongoDB response interface
interface ExerciseResponse {
    _id: string;
    name: string;
    description: string;
    instructions: string;
    image: string;
    category: string;
    createdAt?: Date;
    updatedAt?: Date;
}

// Transform MongoDB response to frontend format
const transformExercise = (exercise: ExerciseResponse): Exercise => ({
    id: exercise._id,
    name: exercise.name,
    description: exercise.description,
    instructions: exercise.instructions,
    image: exercise.image,
    category: exercise.category,
    createdAt: exercise.createdAt,
    updatedAt: exercise.updatedAt,
});

export const exerciseApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Get all exercises
        getExercises: builder.query<Exercise[], void>({
            query: () => `${EXERCISES_URL}`,
            transformResponse: (response: ExerciseResponse[]) => response.map(transformExercise),
        }),

        // Get exercises grouped by category
        getExercisesByCategory: builder.query<Record<string, Exercise[]>, void>({
            query: () => `${EXERCISES_URL}/by-category`,
            transformResponse: (response: Record<string, ExerciseResponse[]>) => {
                const transformed: Record<string, Exercise[]> = {};
                for (const category in response) {
                    transformed[category] = response[category].map(transformExercise);
                }
                return transformed;
            },
        }),
    }),
});

export const { useGetExercisesQuery, useGetExercisesByCategoryQuery } = exerciseApiSlice;
