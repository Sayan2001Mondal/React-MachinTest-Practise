import React, {useState,useEffect} from "react";
import { api } from "../api/api";
import { Box ,Typography, Button,List,ListItem,ListItemButton,ListItemText} from "@mui/material";

export default function SideBar({onSelect}){
  const [categories,setCategories] = useState([])


  useEffect(() => {
    const fetchCategory = async() => {
      const res = await api.get("/products/categories")
      setCategories(res.data || [])
    }
    fetchCategory()
  },[])

  return(
    <Box>
      <Typography variant="h6">
        Categories
      </Typography>
      <List>
        <ListItemButton onClick={() => onSelect("all")}>
          <ListItemText primary="All Products" />
        </ListItemButton>
        {categories.map((cat) => (
          <ListItemButton key={cat} onClick={() => onSelect(cat)}>
            <ListItemText primary={cat.toUpperCase()} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )
}