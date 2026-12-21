// ============================================================
// todoApiSlice.js  ->  All the Todo API calls in ONE place.
// Think of it as a menu: each item below is one request the
// frontend can send to the backend.
//
// It "plugs into" apiSlice using injectEndpoints, so it shares the
// same settings (baseUrl, cookies) and the same cache.
//
// Two kinds of calls:
//   query    = READ data   (GET).
//              Runs BY ITSELF when the component opens.
//              Hook name: use<Name>Query  -> const { data } = useGetTodosQuery()
//   mutation = CHANGE data (POST / PATCH / DELETE).
//              Runs ONLY when you call it (e.g. on a button click).
//              Hook name: use<Name>Mutation -> const [createTodo] = useCreateTodoMutation()
//
// Tags keep the screen fresh automatically (like a "label" on cached data):
//   providesTags    -> "this data has the label Todo"
//   invalidatesTags -> "anything labelled Todo is now OLD, fetch it again"
// So after create/update/delete, the todo list reloads by itself
// (no manual refetch() needed).
// ============================================================
import { apiSlice } from "./apiSlice";

const todoApiSlice = apiSlice.injectEndpoints({
  // builder = a helper RTK Query gives us. builder.query(...) makes a READ call,
  // builder.mutation(...) makes a CHANGE call.
  // query: (arg) => ({...}) = "what you pass to the hook becomes arg;
  // return the URL / method / body to send".
  endpoints: (builder) => ({
    // GET /api/todos -> returns an array of ALL todos.
    // Used in: HomePage (to show the list).
    getTodos: builder.query({
      query: () => ({
        url: "/api/todos",
      }),
      providesTags: ["Todo"],
    }),

    // GET /api/todos/:id -> returns ONE todo.
    // Used in: UpdateTodo (to fill the form with the old values).
    getTodoById: builder.query({
      query: (id) => ({
        url: `/api/todos/${id}`,
      }),
      providesTags: ["Todo"],
    }),

    // POST /api/todos/create -> makes a new todo.
    // data = { title, description }
    // Used in: CreateTodo.
    createTodo: builder.mutation({
      query: (data) => ({
        url: "/api/todos/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Todo"],
    }),

    // PATCH /api/todos/update -> changes an existing todo.
    // data = { id, title, description, isCompleted }  (the backend reads id from the body)
    // Used in: UpdateTodo.
    updateTodo: builder.mutation({
      query: (data) => ({
        url: "/api/todos/update",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Todo"],
    }),

    // DELETE /api/todos/delete?id=... -> removes a todo.
    // id = the todo's _id. "params" turns it into ?id=... in the URL.
    // Used in: HomePage (Delete button).
    deleteTodo: builder.mutation({
      query: (id) => ({
        url: "/api/todos/delete",
        method: "DELETE",
        params: { id },
      }),
      invalidatesTags: ["Todo"],
    }),
  }),
});

// RTK Query auto-makes one hook per endpoint: use + Name + Query/Mutation.
export const {
  useGetTodosQuery,
  useGetTodoByIdQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todoApiSlice;
