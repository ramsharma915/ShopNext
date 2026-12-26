import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({

    name: "orders",

    initialState: {
        orders: [],
        loading: false,
        error: null
    },

    reducers: {

        // SET ALL ORDERS
        setOrders: (state, action) => {
            state.orders = action.payload;
            state.error = null;
        },


        // UPDATE ORDER STATUS
        updateOrderStatus: (state, action) => {

            const { id, status } = action.payload;

            const order = state.orders.find(
                (item) => item._id === id
            );

            if (order) {
                order.status = status;
            }

        },


        // LOADING
        setLoading: (state, action) => {
            state.loading = action.payload;
        },


        // ERROR
        setError: (state, action) => {
            state.error = action.payload;
        },


        // CLEAR ERROR
        clearOrderError: (state) => {
            state.error = null;
        },


        // CLEAR ORDERS
        clearOrders: (state) => {
            state.orders = [];
            state.loading = false;
            state.error = null;
        }

    }

});


export const {
    setOrders,
    updateOrderStatus,
    setLoading,
    setError,
    clearOrderError,
    clearOrders
} = orderSlice.actions;


export default orderSlice.reducer;
