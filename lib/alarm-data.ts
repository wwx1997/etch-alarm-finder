import type { Alarm, Category } from '@/types/alarm';
import categoriesJson from '@/data/categories.json';
import vacuum from '@/data/alarms/vacuum.json';
import gas from '@/data/alarms/gas.json';
import rf from '@/data/alarms/rf.json';
import matching from '@/data/alarms/matching-network.json';
import plasma from '@/data/alarms/plasma.json';
import esc from '@/data/alarms/esc.json';
import helium from '@/data/alarms/backside-helium.json';
import apc from '@/data/alarms/apc.json';
import temperature from '@/data/alarms/temperature.json';
import robot from '@/data/alarms/robot.json';
import wafer from '@/data/alarms/wafer-handling.json';
import loadLock from '@/data/alarms/load-lock.json';
import facility from '@/data/alarms/facility.json';
import safety from '@/data/alarms/safety.json';
import communication from '@/data/alarms/communication.json';
import process from '@/data/alarms/process.json';

export const alarms: Alarm[] = [vacuum, gas, rf, matching, plasma, esc, helium, apc, temperature, robot, wafer, loadLock, facility, safety, communication, process].flat() as Alarm[];
export const categories = categoriesJson as Category[];
export const alarmMap = new Map(alarms.map(alarm => [alarm.id, alarm]));
export const moduleBySlug = new Map(categories.map(category => [category.slug, category]));

export function getAlarm(id: string) { return alarmMap.get(decodeURIComponent(id).toUpperCase()); }
export function getModuleAlarms(slug: string) {
  const category = moduleBySlug.get(decodeURIComponent(slug));
  return category ? alarms.filter(alarm => alarm.module === category.name) : [];
}
