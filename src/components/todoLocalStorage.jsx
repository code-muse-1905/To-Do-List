const todoKey = "abc";

export const getLocalTodoStorageData = () => {
    const rawTodo = localStorage.getItem(todoKey);
    if (!rawTodo){
        return [];
    }  
    return JSON.parse(rawTodo);
};

export const abcsetLocalTodoStorageData = (task) => {
    localStorage.setItem(todoKey, JSON.stringify(task)); 
};
