import * as live from './airtable';
import * as mock from './airtable.mock';

const isMock = process.env.MOCK_API === 'true';

export const getRecordCount = isMock ? mock.getRecordCount : live.getRecordCount;
export const getRecords = isMock ? mock.getRecords : live.getRecords;
export const createRecord = isMock ? mock.createRecord : live.createRecord;
