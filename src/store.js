export const initialStore=()=>{
  return{
    listContact: [],
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_contact':

      return {
        ...store,
        listContact: action.payload
      };
    default:
      throw Error('Unknown action.');
  }    
}
