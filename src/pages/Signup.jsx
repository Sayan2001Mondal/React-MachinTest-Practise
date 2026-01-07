import {useForm} from "react-hook-form"
import { useAuth } from "../contexts/AuthContext"
import {Box,Button,Container,InputAdornment,Paper,TextField,IconButton,Typography} from "@mui/material"
import {Visibility,VisibilityOff} from "@mui/icons-material"
import { useState } from "react"
import {useNavigate} from "react-router-dom"

export default function Signup(){
    const {register,handleSubmit,formState:{errors}} = useForm()
    const {signup} = useAuth()
    const [showPassword,setShowPassword] = useState(false)
    const [showConfirmPassword,setShowConfirmPassword] = useState(false)
    const navigate = useNavigate()


    const confirmPasswordToggle = () => {
        setShowConfirmPassword(!showConfirmPassword)
    }

    const toggle = () => {
        setShowPassword(!showPassword)
    }

    const onSubmit = (data) => {
        signup(data)
        navigate("/login")
    }

    return(
        <Container>
            <Paper elevation={10} sx={{mt:8, p:3, mb:8}} >
            <Typography variant="h3" textAlign="center"  >Signup Form</Typography>
            <form action="" onSubmit={handleSubmit(onSubmit)} >
                <Box sx={{display:"flex", flexDirection:"column", gap:2}} >
                    <TextField variant="outlined" label="name" {...register("name",{required: "Please enter your name"})}  />
                    {errors.name && <Typography>{errors.name.message}</Typography>}
                    <TextField variant="outlined" label="email" type="email" {...register("email",{required: "Please enter your email"})}  />
                    {errors.email && <Typography>{errors.email.message}</Typography>}
                    <TextField variant="outlined" label="password" type={showPassword ? "text" : "password"} {...register("password", {required: "Please enter your Password", minLength:{value: 6, message: "Password must be of 6 characters"}})}
                    slotProps={{
                        input: {
                            endAdornment:(
                                <InputAdornment position="end">
                                    <IconButton onClick={toggle} >
                                        {showPassword ? <VisibilityOff/>:<Visibility/>}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }
                    }}
                    />
                    {errors.password && <Typography>{errors.password.message}</Typography>}
                    <TextField variant="outlined" label="confirm-password" type={showConfirmPassword? "text": "password"} {...register("confirmPassword", {required: "enter your password again"})}
                        slotProps={{
                            input: {
                                endAdornment:(
                                    <InputAdornment position="end">
                                        <IconButton onClick={confirmPasswordToggle} >
                                            {showConfirmPassword? <VisibilityOff/>:<Visibility/>}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }
                        }}
                    />
                    {errors.showConfirmPassword && <Typography>{errors.showConfirmPassword.message}</Typography>}
                    <Button variant="contained" type="submit" >Signup</Button>
                    <Button variant="contained" onClick={() => navigate("/login")} >Go to Login</Button>
                </Box>
            </form>
            </Paper>
        </Container>
    )
}