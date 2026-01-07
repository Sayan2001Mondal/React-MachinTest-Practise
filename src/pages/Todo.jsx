import React, {useState, useEffect} from "react";
import {Container,Button, TextField, Typography, Box , Divider , Card, CardHeader, CardActions} from "@mui/material"

export default function Todo(){
    const [todos,setTodos] = useState(() => {
        return JSON.parse(localStorage.getItem("todos")) || []
    })
    const [text,setText] = useState("")
    const [editIndex, setEditIndex] = useState(null)
    const[filtered,setFiltered] = useState("all")
    const [search,setSearch] = useState("")

    useEffect(() => {
        localStorage.setItem("todos",JSON.stringify(todos))
    },[todos])

    const handleTodos = () => {
        if(!text.trim()) return
        if(editIndex !== null){
            const updated = [...todos]
            updated[editIndex].title = text
            setTodos(updated)
            setEditIndex(null)
        }
        else{
            setTodos([...todos, {id: Date.now(), title: text, completed: false}])
        }
        setText("")
    }

    const handleComplete = (id) => {
        const updated = todos.map((t) => t.id === id ? {...t, completed: !t.completed}: t)
        setTodos(updated)
    }

    const handleEdit = (id) => {
        const updated = todos.find((t) => t.id === id)
        setText(updated.title)
        setEditIndex(todos.findIndex((t) => t.id === id))
    }

    const handleDelete = (id) => {
        setTodos(todos.filter((t) => t.id !== id))
    }

    const filteredTodos = todos.filter((t) => {
        if(filtered === "all") return true
        if(filtered === "active") return !t.completed
        if(filtered === "completed") return t.completed
    }).filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))

  return(
    <>
    
   <Container>
    <Box display="flex" flexDirection="column">
        <Typography variant="h4" >Todo-App</Typography>
        <TextField type="text" value={text}   onChange={(e) => setText(e.target.value)} label="Enter todo" onKeyDown={(e) => e.key === "Enter" && handleTodos()} />
         <Button variant="contained" onClick={handleTodos} >{editIndex !== null ? "Update" : "ADD"}</Button>   
    </Box>
    <Box>
        <TextField type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search-todos" />
        <Box>
            <Button variant={filtered === "all" ? "contained" : "outlined"} onClick={() => setFiltered("all")}>All</Button>
            <Button variant={filtered === "active" ? "contained" : "outlined"} onClick={() => setFiltered("active")}>Active</Button>
            <Button variant={filtered === "completed" ? "contained" : "outlined"} onClick={() => setFiltered("completed")}>Completed</Button>
        </Box>
    </Box>
    <Box>
        {filteredTodos.map((t) => (
            <Card key={t.id} style={{marginTop: "10px"}}>
            <CardHeader title= {t.title} style={{textDecoration: t.completed ? "line-through" : "none"}} />
            <CardActions>
                <Button variant="contained" color={t.completed ? "secondary" : "primary"} onClick={() => handleComplete(t.id)} >{t.completed ? "Undo" : "Complete"}</Button>
                <Button variant="outlined" onClick={() => handleEdit(t.id)}>Edit</Button>
                <Button variant="outlined" color="error" onClick={() => handleDelete(t.id)}>Delete</Button>
                </CardActions>
            </Card>
        ))}
        </Box>
   </Container>
   <Container>
        <Box display="flex" flexDirection="column">
            <Typography variant="h4" textAlign="center" >Todo-App</Typography>
            <Box >
                <TextField  type="text" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleTodos()} />
                    <Button variant="contained">{editIndex !== null ? "Update" : "Add"}</Button>
            </Box>
            <Box>
                <TextField type="text" value={search} onChange={(e)=> setSearch(e.target.value)} placeholder="search your todos" />
                    <Box>
                       <Button variant={filtered === "all" ? "contained" : "outlined"} onClick={() => setFiltered("all")}>All</Button>
                       <Button variant={filtered === "active" ? "contained" : "outlined"} onClick={() => setFiltered("active")} >Active</Button>
                       <Button variant={filtered === "complete" ? "contained" : "outlined"} onClick={() => setFiltered("completed")}>Completed</Button>
                    </Box>
            </Box>
           {filteredTodos.map((t) => (
            <Card key={t.id}>
                <CardHeader title={t.title} style={{textDecoration: t.completed ? "line-through" : "none"}} />
                <CardActions>
                    <Button variant="contained" color={t.completed ? "primary" : "secondary"} onClick={() => handleComplete(t.id)}>{t.completed ? "Undo" : "Complete"}</Button>
                    <Button variant="outlined" onClick={() => handleEdit(t.id)} >Edit</Button>
                    <Button variant="outlined" color="error" onClick={() => handleDelete(t.id)}>Delete</Button>
                </CardActions>
            </Card>
           ))}
        </Box>
   </Container>
   </>
  )
}