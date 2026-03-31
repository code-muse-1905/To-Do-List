import { useEffect, useState } from 'react'
import './Todo.css'
import { TodoForm } from './todoform.jsx';
import { TodoList } from './todolist.jsx';
import { TodoDate } from './todoDate';
import { getLocalTodoStorageData, setLocalTodoStorageData } from './todoLocalStorage';


export const Todo=()=>{

    const [task,setTask] = useState(()=>getLocalTodoStorageData()) ;
    setLocalTodoStorageData(task) ;
    
    const HandleFormSubmit=(inputValue)=>{
        const {id,content,checked} = inputValue ;
        if(!content) return ;
        // if(task.includes(inputValue)) return ; {/*include method is for array , for objects below is the method*/} 
        const isTodoContentMatched = task.find((currTask)=>currTask.content===content) ;
        if(isTodoContentMatched) return ;

        setTask((prev)=>[...prev,{id,content,checked}]); /*if key and value is same then just write one not like key:value*/
    }

    const handledelete=(value)=>{
        const updatedTask = task.filter((currTask)=> currTask.content!==value );
        setTask(updatedTask) ;
    }

    const handleCheck=(value)=>{
        const updatedTask = task.map((currTask)=>{
            if(currTask.content===value){
                return {...currTask,checked:!currTask.checked}
            }else{
                return currTask ;
            }
    })
        setTask(updatedTask) ;
    }

    const handleClearTodo=()=>{
        setTask([]) ;
    }
    
    return(<>
        <section className="todo-container">

            <header>
                <h1>Todo List</h1>
                <TodoDate />
            </header>
            
            <TodoForm onAddTodo={HandleFormSubmit}/>

            <section className="myUnOrdList">
                <ul >{task.map((currTask)=>{
                    return (
                        <TodoList key={currTask.id} data={currTask.content} checked={currTask.checked} onHandleDeleteTodo={handledelete} onHandleCheckTodo={handleCheck}/>
                    );
                })}</ul>
            </section>

            <section>
                <button className='clear-btn' onClick={handleClearTodo} style={{display:task.length>0?'block':'none'}}>
                    ClearAll 
                </button>
            </section>

        </section>
    </>)
}