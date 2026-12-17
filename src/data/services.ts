export type ServiceIcon = 'fridge-repair' | 'fridge-care' | 'freezer-repair' | 'freezer-care'

export type Service = {
  title: string
  description: string
  icon: ServiceIcon
}

export const services: Service[] = [
  {
    title: 'Reparación de neveras',
    description: 'Atención para fallas en neveras, con revisión del equipo en tu domicilio.',
    icon: 'fridge-repair',
  },
  {
    title: 'Mantenimiento de neveras',
    description: 'Revisión y mantenimiento para ayudar a conservar el buen funcionamiento de tu nevera.',
    icon: 'fridge-care',
  },
  {
    title: 'Reparación de congeladores',
    description: 'Revisión y reparación de fallas en congeladores directamente en casa.',
    icon: 'freezer-repair',
  },
  {
    title: 'Mantenimiento de congeladores',
    description: 'Mantenimiento para revisar el estado y funcionamiento de tu congelador.',
    icon: 'freezer-care',
  },
]
