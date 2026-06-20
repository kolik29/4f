import InputNumber from "../Inputs/Number"
import InputText from "../Inputs/Text"
import InputRange from "../Inputs/Range"
import InputSelect from "../Inputs/Select"
import InputTextarea from "../Inputs/Textarea"
import { Button, Typography } from "@mui/material"
import InputCheckbox from "../Inputs/Checkbox"
import InputTable from "../Inputs/Table"
import Grid from "@mui/material/Grid"
import Divider from '@mui/material/Divider';
import { WEAPON_TYPES } from "../../constants/weapons"

const Form = () => {
    return (
        <>
            <Grid container spacing={2} sx={{ p: 2 }}>
                <Grid size={{ xs: 12 }}>
                    <InputText
                        name="characterMame"
                        id="characterMame"
                        label="Имя персонажа"
                    ></InputText>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <InputText
                        name="playerName"
                        id="playerName"
                        label="Имя игрока"
                    ></InputText>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <InputText
                        name="callsign"
                        id="callsign"
                        label="Позывной"
                    ></InputText>
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <InputSelect
                        name="origin"
                        id="origin"
                        label="Происхождение"
                        options={[
                            {
                                value: "Ад",
                                label: "Ад"
                            },
                            {
                                value: "Рай",
                                label: "Рай"
                            },
                            {
                                value: "Смерть",
                                label: "Смерть"
                            },
                            {
                                value: "Чума",
                                label: "Чума"
                            },
                            {
                                value: "Война",
                                label: "Война"
                            },
                            {
                                value: "Голод",
                                label: "Голод"
                            }
                        ]}
                    ></InputSelect>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <InputNumber
                        name="age"
                        id="age"
                        label="Возраст"
                    ></InputNumber>
                </Grid>
            </Grid>
            <Divider />
            <Grid container spacing={2} sx={{ p: 2 }}>
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <InputRange
                        name="strength"
                        id="strength"
                        label="Сила"
                        min={1}
                        max={18}
                    ></InputRange>
                    <InputCheckbox
                        name="athletics"
                        id="athletics"
                        label="Атлетика"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="oneHandedWeapone"
                        id="oneHandedWeapone"
                        label="Одноручное оружие"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="twoHandedWeapone"
                        id="twoHandedWeapone"
                        label="Двуручное оружие"
                    ></InputCheckbox>
                </Grid>
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <InputRange
                        name="constitution"
                        id="constitution"
                        label="Телосложение"
                        min={1}
                        max={18}
                    ></InputRange>
                </Grid>
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <InputRange
                        name="dexterity"
                        id="dexterity"
                        label="Ловкость"
                        min={1}
                        max={18}
                    ></InputRange>
                    <InputCheckbox
                        name="sleightOfHand"
                        id="sleightOfHand"
                        label="Ловкость рук"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="stealth"
                        id="stealth"
                        label="Скрытность"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="rangedWeapon"
                        id="rangedWeapon"
                        label="Стрелковое оружие"
                    ></InputCheckbox>
                </Grid>
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <InputRange
                        name="intelligence"
                        id="intelligence"
                        label="Интеллект"
                        min={1}
                        max={18}
                    ></InputRange>
                    <InputCheckbox
                        name="history"
                        id="history"
                        label="История"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="analysis"
                        id="analysis"
                        label="Анализ"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="botany"
                        id="botany"
                        label="Ботаника"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="zoology"
                        id="zoology"
                        label="Зоология"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="religion"
                        id="religion"
                        label="Религия"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="magic"
                        id="magic"
                        label="Магия"
                    ></InputCheckbox>
                </Grid>
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <InputRange
                        name="wisdom"
                        id="wisdom"
                        label="Мудрость"
                        min={1}
                        max={18}
                    ></InputRange>
                    <InputCheckbox
                        name="city"
                        id="city"
                        label="Город"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="medicine"
                        id="medicine"
                        label="Медицина"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="survival"
                        id="survival"
                        label="Выживание"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="cooking"
                        id="cooking"
                        label="Кулинария"
                    ></InputCheckbox>
                </Grid>
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <InputRange
                        name="charisma"
                        id="charisma"
                        label="Харизма"
                        min={1}
                        max={18}
                    ></InputRange>
                    <InputCheckbox
                        name="deception"
                        id="deception"
                        label="Обман"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="persuasion"
                        id="persuasion"
                        label="Убеждение"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="performance"
                        id="performance"
                        label="Выступление"
                    ></InputCheckbox>
                    <InputCheckbox
                        name="intimidation"
                        id="intimidation"
                        label="Запугивание"
                    ></InputCheckbox>
                </Grid>
            </Grid>
            <Divider />
            <Grid container spacing={2} sx={{ p: 2 }}>
                <Grid
                    container
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <InputRange
                        name="armorClass"
                        id="armorClass"
                        label="Очки защиты"
                        min={1}
                        max={18}
                    ></InputRange>
                    <InputRange
                        name="initiative"
                        id="initiative"
                        label="Инициатива"
                        min={1}
                        max={18}
                    ></InputRange>
                    <InputRange
                        name="speed"
                        id="speed"
                        label="Скорость"
                        min={1}
                        max={18}
                    ></InputRange>
                </Grid>
                <Grid
                    container
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <Grid size={{ xs: 12 }}>
                        <Typography gutterBottom>Хиты</Typography>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <InputNumber
                            name="hitPointsMax"
                            id="hitPointsMax"
                            label="Всего"
                        ></InputNumber>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <InputNumber
                            name="hitPointsCurrent"
                            id="hitPointsCurrent"
                            label="Потрачено"
                        ></InputNumber>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <InputNumber
                            name="hitPointsMax"
                            id="hitPointsMax"
                            label="Всего"
                        ></InputNumber>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <InputNumber
                            name="hitPointsCurrent"
                            id="hitPointsCurrent"
                            label="Потрачено"
                        ></InputNumber>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <InputText
                            name="hitPointsTemporary"
                            id="hitPointsTemporary"
                            label="Временные хиты"
                        ></InputText>
                    </Grid>
                </Grid>
                <Grid
                    container
                    size={{ xs: 12, md: 4 }}
                    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px', p: 2 }}
                >
                    <Grid size={{ xs: 12 }}>
                        <InputSelect
                            name="hitDice"
                            id="hitDice"
                            label="Кость хитов"
                            options={[
                                {
                                    value: "d6",
                                    label: "d6"
                                },
                                {
                                    value: "d8",
                                    label: "d8"
                                },
                                {
                                    value: "d10",
                                    label: "d10"
                                },
                                {
                                    value: "d12",
                                    label: "d12"
                                }
                            ]}
                        ></InputSelect>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <InputNumber
                            name="hitDiceTotal"
                            id="hitDiceTotal"
                            label="Всего"
                        ></InputNumber>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <InputNumber
                            name="hitDiceSpent"
                            id="hitDiceSpent"
                            label="Потрачено"
                        ></InputNumber>
                    </Grid>
                </Grid>
            </Grid>
            <Grid container sx={{ p: 2 }}>
                <Grid size={{ xs: 12 }}>
                    <InputTable
                        name="attacks"
                        id="attacks"
                        label="Атаки оружием"
                        columns={[
                            {
                                name: "name",
                                label: "Название",
                                "type": "text"
                            },
                            {
                                name: "attackBonus",
                                label: "Бонус атаки",
                                "type": "number"
                            },
                            {
                                name: "damage",
                                label: "Урон",
                                "type": "number"
                            },
                            {
                                name: "type",
                                label: "Вид",
                                "type": "select",
                                options: WEAPON_TYPES
                            },
                            {
                                name: "range",
                                label: "Дальность",
                                "type": "text"
                            }
                        ]}
                    ></InputTable>
                </Grid>
            </Grid>
            <Divider />
            <Grid container sx={{ p: 2 }}>
                <Grid size={{ xs: 12 }}>
                    <InputTextarea
                        name="features"
                        id="features"
                        label="Особенности"
                    ></InputTextarea>
                </Grid>
            </Grid>
            <Divider />
            <Grid container sx={{ p: 2 }}>
                <Grid size={{ xs: 12 }}>
                    <Button variant="contained" color="primary">Сжечь!!!</Button>
                </Grid>
            </Grid>
        </>
    )
}

export default Form