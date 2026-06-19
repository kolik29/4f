import { TextField } from "@mui/material"
import type { InputTextType } from "../../../types/InputType"

const InputText = ({name, id, label, value, onChange}: InputTextType) => {
    return (
        <>
            <TextField
                fullWidth 
                name={name}
                id={id}
                label={label}
                value={value}
                onChange={onChange}
            />
        </>
    )
}

export default InputText