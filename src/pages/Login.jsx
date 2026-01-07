import {Container,Box,Paper,Typography,TextField,IconButton,InputAdornment,Button} from "@mui/material"
import React, {useState} from "react"
import { useForm } from "react-hook-form"
import { useAuth } from "../contexts/AuthContext"
import { useNavigate } from "react-router-dom"
import { Visibility,VisibilityOff } from "@mui/icons-material"

export default function Login(){
    const {register,handleSubmit,formState:{errors}} = useForm()
    const navigate = useNavigate()
    const {login} = useAuth()
    const [showPassword,setShowPassword] = useState(false)


    const toggle = () => {
        setShowPassword(!showPassword)
    }

    const onSubmit = (data) => {
        login(data.email , data.password)
        navigate("/")
    }

    return(
        <Container>
            <Box>
                <Typography variant="h3" >Login</Typography>
                <form action="" onSubmit={handleSubmit(onSubmit)} >
                    <Box sx={{display:"flex", flexDirection:"column", gap:2}} >
                        <TextField label="email" type="email" {...register("email", {required: "Email must not be empty"})} />
                        {errors.email && <Typography>{errors.email.message}</Typography>}
                        <TextField label="password" type={showPassword ? "text" : "password"} variant="outlined" {...register("password",{required: "Password must not be empty", minLength:{value: 6, message:"Password must not be less than 6 characters"}})}
                            slotProps={{
                                input:{
                                    endAdornment:(
                                        <InputAdornment position="end">
                                            <IconButton onClick={toggle} >
                                                {showPassword? <VisibilityOff/>:<Visibility/>}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }
                            }}
                        />
                        {errors.password && <Typography>{errors.password.message}</Typography>}

                    </Box>
                    <Button type="submit" variant="contained" >Login</Button>
                    <Button variant="contained" onClick={() => navigate("/signup")} >Sign Up</Button>
                </form>
            </Box>
        </Container>
    )
}
