import { TextField } from "@mui/material"

const InputText = ({id, label}: {id: string, label: string}) => {
    return (
        <>
            <TextField
                id={id}
                label={label}
            />
        </>
    )
}

export default InputText