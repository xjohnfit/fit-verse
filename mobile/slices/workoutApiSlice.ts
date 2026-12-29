import { apiSlice } from './apiSlice';

const BASE_URL = '/workouts';

export const workoutApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        createWorkout: builder.mutation({
            query: (workoutData) => ({
                url: `${BASE_URL}`,
                method: 'POST',
                body: workoutData,
            }),
            invalidatesTags: ['Workout'],
        }),
        getWorkouts: builder.query({
            query: () => ({
                url: `${BASE_URL}`,
                method: 'GET',
            }),
            providesTags: ['Workout'],
        }),
        deleteWorkout: builder.mutation({
            query: (id) => ({
                url: `${BASE_URL}/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Workout'],
        }),
        getWorkoutStats: builder.query({
            query: () => ({
                url: `${BASE_URL}/stats`,
                method: 'GET',
            }),
            providesTags: ['Workout'],
        }),
    }),
});

export const {
    useCreateWorkoutMutation,
    useGetWorkoutsQuery,
    useDeleteWorkoutMutation,
    useGetWorkoutStatsQuery,
} = workoutApiSlice;
