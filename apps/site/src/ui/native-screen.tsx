'use client'

import { calendarDays } from 'afrodite/icons/calendar-days'
import {
  AfroditeProvider,
  Avatar,
  Button,
  Card,
  Chip,
  Icon,
  Switch,
  socialApp,
  Text,
  TextField,
  trashout,
} from 'afrodite/native'
import { useState } from 'react'
import { View } from 'react-native'
import { useDark, usePreset } from '@/theme'

const Screen = () => {
  const [reminder, setReminder] = useState(true)
  return (
    <View style={{ gap: 16, padding: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Avatar.Root name="Marina Duarte" />
        <View style={{ flex: 1 }}>
          <Text size="xl" weight="semibold">
            Oi, Marina
          </Text>
          <Text tone="content-muted">Você tem uma visita hoje</Text>
        </View>
      </View>
      <Card.Root>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon data={calendarDays} size={20} />
          <Card.Title>Rua das Palmeiras, 210</Card.Title>
        </View>
        <Card.Text>Hoje, das 14h às 15h</Card.Text>
        <Chip.Root variant="success">Confirmada</Chip.Root>
      </Card.Root>
      <TextField.Field label="Recado para a equipe" placeholder="Portão azul, tocar duas vezes" />
      <Switch.Root value={reminder} onValueChange={setReminder}>
        Lembrar uma hora antes
      </Switch.Root>
      <Button.Root fullWidth>
        <Button.Text>Estou a caminho</Button.Text>
      </Button.Root>
    </View>
  )
}

export default function Demo() {
  const preset = usePreset() === 'trashout' ? trashout : socialApp
  return (
    <AfroditeProvider preset={preset} mode={useDark() ? 'dark' : 'light'}>
      <Screen />
    </AfroditeProvider>
  )
}
