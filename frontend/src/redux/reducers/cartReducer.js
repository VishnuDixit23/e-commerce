const initialState = {
    items : [],
};


const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case "ADD_TO_CART":
            const { product, quantity } = action.payload;
            const existingItem = state.items.find((item)=> item.product._id === product._id);
            if(existingItem){
                return {
                    ...state,
                    items : state.items.map((item)=> 
                        item.product._id === product._id ? {...item, quantity: item.quantity + quantity} : item
                    ),
                };
            }
            return {
                ...state,
                items: [...state.items, {product, quantity}],
            };
        case "REMOVE_FROM_CART":
            const id = action.payload;
            return {
                ...state,
                items: state.items.filter((item)=> item.product._id !== id),
            };
        case "CLEAR_CART":
            return {
                ...state,
                items: [],
            };
        default:
            return state;
    }
};


export default cartReducer;