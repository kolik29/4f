import InputNumber from "../Inputs/Number"
import InputText from "../Inputs/Text"
import InputRange from "../Inputs/Range"
import InputSelect from "../Inputs/Select"
import InputTextarea from "../Inputs/Textarea"

const Form = () => {
    return (
        <>
            <InputText id="name" label="Имя"></InputText>
            <InputNumber id="age" label="Возраст"></InputNumber>
            <InputRange id="strength" label="Сила"></InputRange>
            <InputSelect id="diceHit" label="Кость хитов"></InputSelect>
            <InputTextarea id="features" label="Особенности"></InputTextarea>
        </>
    )
}

export default Form