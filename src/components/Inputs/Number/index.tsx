import { TextField } from "@mui/material"

const InputNumber = ({id, label}: {id: string, label: string}) => {
    return (
        <>
            <TextField
                id={id}
                label={label}
                type="number"
            />
        </>
    )
}

export default InputNumber