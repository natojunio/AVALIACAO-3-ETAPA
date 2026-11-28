import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Circle } from 'react-native-svg';
import { Card, Row, useColors, Muted } from './UI';
function WalkingDog({ color }: { color: string }) {
  return <Svg width={25} height={25} viewBox="0 0 32 32" fill="none">
    <Path d="M5 13.5c1.2-2.2 3.6-3.4 6.6-3.4h7.1c1.8 0 3.2.7 4.2 2l2.7 1.1 2.1 3.2-1.8 1.1-2.4-2.2-2.1-.4-1.1 4.3 2.1 7.1h-2.5l-3.1-6.4-3.4-.3-2.2 6.7H9.1l.7-8.1-3.3-1.5-1.5-3.2Z" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="m9.2 10.3-.5-3.2 3.2 2.7M21 12.1l1.1-3.2 2.1 2.4M12.8 20.1l-2.5 2.3M20.1 20.2l2.4 2.1" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={17.4} cy={12.2} r={.8} fill={color} />
  </Svg>;
}
export default function StatusCard({ title, value, icon, note }: { title: string; value: string; icon: React.ComponentProps<typeof Ionicons>['name']; note?: string }) {
  const c = useColors();
  return <Card style={{ borderRadius: 22, gap: 10 }}><Row><View style={{ width: 43, height: 43, borderRadius: 16, backgroundColor: c.surfaceAlt, alignItems: 'center', justifyContent: 'center' }}>{title === 'Atividade' ? <WalkingDog color={c.primary} /> : <Ionicons name={icon} size={23} color={c.primary} />}</View><Text style={{ flex: 1, color: c.text, fontWeight: '800', fontSize: 15 }}>{title}</Text></Row><Text style={{ color: c.text, fontSize: 20, fontWeight: '900' }}>{value}</Text>{note ? <Muted style={{ lineHeight: 18 }}>{note}</Muted> : null}</Card>;
}
