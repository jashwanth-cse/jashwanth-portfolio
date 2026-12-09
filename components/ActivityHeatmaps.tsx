'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Github, Code2, ArrowUpRight } from 'lucide-react';
import { githubBadges } from '@/content/activity-badges';

type Day = { date: string; count: number };
type Badge = { name: string; image: string; theme?: boolean };
const githubUrl = 'https://github-contributions-api.jogruber.de/v4/jashwanth-cse?y=last';
const leetcodeQuery = 'query userCalendar($username: String!, $year: Int) { matchedUser(username: $username) { userCalendar(year: $year) { submissionCalendar } badges { id displayName icon } } }';
const leetcodeUrl = `https://proxy.cors.dev/https://leetcode.com/graphql?query=${encodeURIComponent(leetcodeQuery)}&variables=${encodeURIComponent(JSON.stringify({ username: 'jashwanthj', year: new Date().getFullYear() }))}`;

function Heatmap({ title, href, icon: Icon, source, parse, initialBadges = [], parseBadges }: { title: string; href: string; icon: typeof Github; source: string; parse: (value: any) => Day[]; initialBadges?: Badge[]; parseBadges?: (value: any) => Badge[] }) {
  const [days, setDays] = useState<Day[]>([]);
  const [badges, setBadges] = useState<Badge[]>(initialBadges);
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(source, { signal: controller.signal }).then(response => { if (!response.ok) throw new Error('Activity unavailable'); return response.json(); }).then(value => { setDays(parse(value)); if (parseBadges) setBadges(parseBadges(value)); }).catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [source, parse, parseBadges]);
  const year = new Date().getFullYear();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const start = new Date(today); start.setDate(today.getDate() - 119);
  const counts = new Map(days.map(day => [day.date, day.count]));
  const cells = Array.from({ length: 120 }, (_, index) => { const day = new Date(start); day.setDate(start.getDate() + index); const date = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`; return { date, count: counts.get(date) ?? 0 }; });
  return <article className="os-activity"><div className="os-activity__header"><Icon size={21} strokeWidth={1.7} /><div><h3>{title}</h3><span>{year} activity · live</span></div><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} profile`}><ArrowUpRight size={18} /></a></div><div className="os-heatmap" role="img" aria-label={error ? `${title} activity is temporarily unavailable` : `${title} activity over the last 120 days`}>{cells.map(day => <span key={day.date} title={`${day.date}: ${day.count} activities`} data-level={day.count === 0 ? 0 : day.count < 3 ? 1 : day.count < 6 ? 2 : day.count < 10 ? 3 : 4} />)}</div><p>{error ? 'Live activity is temporarily unavailable. Open profile ↗' : days.length ? `${days.reduce((sum, day) => sum + day.count, 0)} activities returned from the public profile` : 'Loading recent activity…'}</p><div className="os-activity__badges" aria-label={`${title} badges`}>{badges.length ? badges.slice(0, 4).map(badge => <a key={badge.name} href={href} target="_blank" rel="noopener noreferrer" title={`${title}: ${badge.name}`}>{badge.theme ? <span className="os-badge-medal" aria-hidden="true">✦</span> : <Image src={badge.image} alt={badge.name} loading="lazy" width={30} height={30} unoptimized onError={event => { event.currentTarget.style.display = 'none'; }} />}<span>{badge.name}</span></a>) : <a className="os-activity__badges-link" href={href} target="_blank" rel="noopener noreferrer">View badges ↗</a>}</div></article>;
}

const parseGithub = (value: any): Day[] => Array.isArray(value?.contributions) ? value.contributions.map((day: any) => ({ date: day.date, count: day.count ?? 0 })) : [];
const parseLeetcode = (value: any): Day[] => { const calendar = value?.data?.matchedUser?.userCalendar?.submissionCalendar; if (!calendar) return []; return Object.entries(JSON.parse(calendar)).map(([timestamp, count]) => ({ date: new Date(Number(timestamp) * 1000).toISOString().slice(0, 10), count: Number(count) })); };
const parseLeetcodeBadges = (value: any): Badge[] => Array.isArray(value?.data?.matchedUser?.badges) ? value.data.matchedUser.badges.map((badge: { displayName: string; icon: string }) => ({ name: badge.displayName, image: badge.icon.startsWith('http') ? badge.icon : `https://leetcode.com${badge.icon}` })) : [];

export function ActivityHeatmaps() { return <div className="os-activity-grid"><Heatmap title="GitHub" href="https://github.com/jashwanth-cse" icon={Github} source={githubUrl} parse={parseGithub} initialBadges={[...githubBadges]} /><Heatmap title="LeetCode" href="https://leetcode.com/u/jashwanthj" icon={Code2} source={leetcodeUrl} parse={parseLeetcode} parseBadges={parseLeetcodeBadges} /></div>; }
