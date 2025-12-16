import { useState, useEffect } from 'react'
import Button from './components/button'
import Navbar from './components/navbar'
import "./App.css"
import { v4 as uuidv4 } from 'uuid';
import Speechbtn from './components/Speechbtn';
import { useForm } from "react-hook-form"
function App() {

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm()


const [todos, settodos] = useState(() => {
  try {
    const saved = localStorage.getItem("key hai ye");
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    console.error("Corrupted local storage:", err);
    return [];
  }
});

const onSubmit = (data) => {
  settodos([
    ...todos,
    {
      uuid: uuidv4(),
      task: data.task,
      from: data.from,
      till: data.till
    }
  ]);

  setValue("task", "");
  setValue("from", "");
  setValue("till", "");
};
  

  useEffect(() => {
    localStorage.setItem("key hai ye", JSON.stringify(todos));
  }, [todos]);


  const handeldelete = (e, id) => {
    settodos(todos.filter(item => item.uuid !== id));
  };

  const handeledit = (e, id) => {
  const selected = todos.find(item => item.uuid === id);

  if (selected) {
    setValue("task", selected.task);
    setValue("from", selected.from);
    setValue("till", selected.till);
  }

  settodos(todos.filter(item => item.uuid !== id));
};



  // 👇 function that receives data from child
  const handleVoiceInput = (text) => {
    setValue("task", text);
    console.log("Received from child:", text);
  };

  return (
    <>
      <Navbar />
      <div className="box">
        <div className="main">
          <div className="headin">Enter Tasks</div>



          <form onSubmit={handleSubmit(onSubmit)}>

          <input type="text" placeholder='enter your Tasks'  {...register("task", { required: true })} />
          {errors.task && <span>This field is required</span>}

          <input type="time" placeholder='from' {...register("from", { required: true })} />
          {errors.from && <span>This field is required</span>}
          
          <input type="time" placeholder='till' {...register("till", { required: true })} />
          {errors.till && <span>This field is required</span>}



          <div className="buttas">
            <button type='submit'>submit</button>
            <Speechbtn onVoiceText={handleVoiceInput} />
          </div>


          </form>

        </div>

       <div className="main">
  <div className="headin">Your Tasks:</div>

  <ul className="task-list">
    {todos.map(item => (
      <li key={item.uuid} className="task-item">
        <span>
          <strong>{item.task}</strong> <br />{item.from} → {item.till}
        </span>
        <div className="buttonontodo">
          <Button text="Edit" func={(e)=>handeledit(e,item.uuid)} />
          <Button text="Delete" func={(e)=>handeldelete(e,item.uuid)} />
        </div>
      </li>
    ))}
  </ul>
</div>
      </div>
      
    </>
  );
}

export default App;
