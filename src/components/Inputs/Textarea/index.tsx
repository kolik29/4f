import { TextField } from "@mui/material"
import type { InputTextareaType } from "../../../types/InputType"

const InputTextarea = ({name, id, label}: InputTextareaType) => {
    return (
        <>
            <TextField
                fullWidth
                name={name}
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