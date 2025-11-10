import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface QueryRequest {
   question: string;
   category: string;
   topK: number;
   threshold: number;
}

export interface ApiResponse {
   success: boolean;
   message: string;
}

export const medicalSlice = createApi({
   reducerPath: 'medicalApi',
   baseQuery: fetchBaseQuery({
      baseUrl: 'http://localhost:8000/api/medical',
      prepareHeaders: (headers, { getState }) => {
         // @ts-ignore
         const token = getState().auth?.token;
         if (token) {
            headers.set('Authorization', `Bearer ${token}`);
         }
         headers.set('Content-Type', 'application/json');
         return headers;
      },
   }),
   tagTypes: ['MedicalQuery', 'MedicalDocument'],
   endpoints: builder => ({
      queryMedical: builder.mutation<ApiResponse, QueryRequest>({
         query: body => ({
            url: 'query',
            method: 'POST',
            body: {
               question: body.question,
               category: body.category || 'general',
               topK: body.topK ?? 10,
               threshold: body.threshold ?? 0.5,
            },
         }),
         invalidatesTags: ['MedicalQuery'],
      }),
      uploadMedicalDocuments: builder.mutation<ApiResponse, { files: File[]; category: string }>({
         query: ({ files, category }) => {
            const formData = new FormData();
            files.forEach(file => formData.append('files', file));
            formData.append('category', category);

            return {
               url: 'ingest/pdf',
               method: 'POST',
               body: formData,
            };
         },
         invalidatesTags: ['MedicalDocument'],
      }),
   }),
});

export const { useQueryMedicalMutation, useUploadMedicalDocumentsMutation } = medicalSlice;
