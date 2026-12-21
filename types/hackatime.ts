export interface HackatimeProject {
  name: string;
  total_seconds: number;
  hours: number;
  minutes: number;
  text: string;
  digital: string;
  percent: number;
}

export interface HackatimeLanguage {
  name: string;
  total_seconds: number;
  text: string;
  hours: number;
  minutes: number;
  percent: number;
  digital: string;
}

interface HackatimeStatsData {
  username: string;
  user_id: string;
  is_coding_activity_visible: boolean;
  is_other_usage_visible: boolean;
  status: string;
  start: string;
  end: string;
  range: string;
  human_readable_range: string;
  total_seconds: number;
  daily_average: number;
  human_readable_total: string;
  human_readable_daily_average: string;
}

export interface HackatimeStatsLanguageData extends HackatimeStatsData {
  languages: Array<HackatimeLanguage>;
}

interface HackatimeStatsProjectData extends HackatimeStatsData {
  projects: Array<HackatimeProject>;
}

export interface HackatimeStatsProject {
  data: HackatimeStatsProjectData;
}
