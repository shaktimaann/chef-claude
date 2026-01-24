export default function Form(props){
    return(
    <div>
        <form className="add-ingredient-form" onSubmit={props.submit}>

        <input 
        type="text"
        placeholder="e.g oregano"
        aria-label="add-ingredient"
        name="ingredient"/>
        <button>+ Add Ingredient</button>


 

        </form>
    </div>
    )
}