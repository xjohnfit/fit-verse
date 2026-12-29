import { apiSlice } from './apiSlice';

const REPORTS_URL = '/reports';

export const reportsApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        reportUser: builder.mutation({
            query: (data) => ({
                url: REPORTS_URL,
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Report'],
        }),
    }),
});

export const { useReportUserMutation } = reportsApiSlice;
