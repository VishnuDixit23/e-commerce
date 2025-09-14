import { createStore, applyMiddleware, combineReducers } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
//import thunk from 'redux-thunk';
import storage from 'redux-persist/lib/storage';
import authReducer from './reducers/authReducer';
import cartReducer from './reducers/cartReducer';

const persistConfig = {
    key: 'root',
    storage,
};

const rootReducer = combineReducers({
    auth: authReducer,
    cart: cartReducer,
});


const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(persistedReducer);
//export const store = createStore(persistedReducer, applyMiddleware(thunk));

export const persistor = persistStore(store);