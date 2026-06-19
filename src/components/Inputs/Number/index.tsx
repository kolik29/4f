import { TextField } from "@mui/material"
import type { InputNumberType } from "../../../types/InputType"

const InputNumber = ({name, id, label, value, onChange}: InputNumberType) => {
    return (
        <>
            <TextField
                fullWidth
                name={name}
                id={id}
                label={label}
                value={value}
                onChange={onChange}
                type="number"
            />
        </>
    )
}

export default InputNumber