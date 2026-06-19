import { Slider, Typography } from "@mui/material"
import type { InputRangeType } from "../../../types/InputType"

const InputRange = ({name, id, label, min, max = 0}: InputRangeType) => {
    const defaultValue = Math.floor(max / 2)

    return (
        <>
            <Typography id={id} gutterBottom>
                {label}
            </Typography>
            <Slider
                name={name}
                size="small"
                defaultValue={defaultValue}
                aria-label="Small"
                valueLabelDisplay="auto"
                step={1}
                min={min}
                max={max}
                aria-labelledby={id}
            />
        </>
    )
}

export default InputRange