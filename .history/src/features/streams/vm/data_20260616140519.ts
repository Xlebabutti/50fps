// data.ts
import { Stream } from "../types"

export const streams: Stream[] = [
  {
    id: "str_01",
    name: "Topd Dog Main",
    description: "Основной стрим боёв Topd Dog, ринг с сеном",
    streamUrl: "https://stream.example.com/live/topdog-main",
    streamKey: "td_live_8f3a2b1c",
    createdBy: "Тёма",
    createdAt: new Date("2025-05-01T08:30:00Z"),
  },
  {
    id: "str_02",
    name: "FSA Mat 1",
    description: "Главный ковёр соревнований по джиу-джитсу",
    streamUrl: "https://stream.example.com/live/fsa-mat1",
    streamKey: "fsa_mat1_9d4e7f2a",
    createdBy: "Антон",
    createdAt: new Date("2025-05-15T11:00:00Z"),
  },
  {
    id: "str_03",
    name: "ErgRace Finals",
    description: "Финальные заезды виртуальных соревнований по гребле",
    streamUrl: "https://stream.example.com/live/ergrace-finals",
    streamKey: "erg_fin_2b6c8e1d",
    createdBy: "Михаил",
    createdAt: new Date("2025-04-21T16:00:00Z"),
  },
  {
    id: "str_04",
    name: "Rusal Live",
    description: "Прямой эфир Smekalka проекта Rusal",
    streamUrl: "https://stream.example.com/live/rusal-smekalka",
    streamKey: "rus_smk_7a1f3d5e",
    createdBy: "Сергей",
    createdAt: new Date("2024-11-01T10:00:00Z"),
  },
]
