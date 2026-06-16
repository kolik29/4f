import { TextareaAutosize, TextField } from "@mui/material"

const InputTextarea = ({id, label}: {id: string, label: string}) => {
    return (
        <>
            <TextField 
                id={id}
                label={label}
                multiline
                rows={3}
            >
            </TextField>
        </>
    )
}

export default InputTextarea