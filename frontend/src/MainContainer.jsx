import TodoList from "./TodoList";

function MainContainer( ){
    return(<div className="Body">
        <div className="listName"> 
            </div>
        <div className= "mainContainer">
            <div className="secondaryContainer">
                <TodoList/>
            </div>
        </div>
    </div>
    );
}

export default MainContainer;
