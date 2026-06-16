import { MenuItem, Select } from "@mui/material"

const InputSelect = ({id, label}: {id: string, label: string}) => {
    return (
        <>
            <Select
                id={id}
                label={label}
            >
                <MenuItem value={10}>Ten</MenuItem>
            </Select>
        </>
    )
}

export default InputSelect