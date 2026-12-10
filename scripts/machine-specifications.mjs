import { site } from './premium-shell.mjs';
const s = site.specifications;
export const machineSpecs = [
 ['Количество групп', `${s.groups} высокие`], ['Объём бойлера', `${s.boilerLitres} л`], ['Материал бойлера', s.boilerMaterial],
 ['Управление', s.control], ['Система нагрева', s.heatingSystem],
 ['Таймеры экстракции', 'Независимые для каждой группы; последнее время сохраняется до следующего пролива'],
 ['Экономайзер', 'Подмешивание холодной воды к горячей из бойлера'],
 ['Полная мощность', `${s.totalPowerWatts} Вт`], ['Мощность ТЭНа', `${s.heatingElementWatts} Вт`],
 ['Питание', `${s.supplyVoltage} В, ${s.frequencyHz} Гц, одна фаза`],
 ['Габариты', s.dimensionsMm.join(' × ') + ' мм'], ['Масса без воды', s.dryWeightKg + ' кг'],
 ['Диаметр портафильтра', `${s.portafilterMm} мм`], ['Паровые трубки', String(s.steamWands)], ['Выход горячей воды', String(s.hotWaterOutlets)],
 ['Помпа', `${s.pumpLitresHour} л/ч; ${s.pumpOrigin}. Настройку выполняет техник`],
 ['Корпус', s.bodyMaterial], ['Цвет боковых панелей', s.panelColour], ['Гарантия', site.warranty], ['Производство', site.origin],
];
export const dimensionsNote = 'Порядок размеров по осям уточняется по руководству. Перед подготовкой места согласуйте монтажную схему.';
