const initialState = {
    user: null,
    token: null,
    isAuthenticated: false,
};

const authReducer = (state = initialState, action) => {
    switch (action.type){
        case "LOGIN_SUCCESS":
        case "REGISTER_SUCCESS": {
            const {user, token} = action.payload;
            return {
                ...state,
                user: user,
                token: token,
                isAuthenticated: true,
            }
        }
        case "LOGOUT": {
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
            }
        }
        default: 
            return state;
    }
};

export default authReducer;