import { FormControl, InputLabel, MenuItem, Select } from "@mui/material"
import type { InputSelectType } from "../../../types/InputType"

const InputSelect = ({ name, id, label, value, onChange, options }: InputSelectType) => {
    return (
        <FormControl fullWidth>
            <InputLabel id={`${id}-label`}>{label}</InputLabel>
            <Select
                labelId={`${id}-label`}
                name={name}
                id={id}
                label={label}
                value={value}
                onChange={onChange}
            >
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    )
}

export default InputSelect