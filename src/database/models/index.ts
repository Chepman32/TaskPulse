/**
 * Database Models Index
 * Exports all WatermelonDB models
 */

import List from './List';
import Task from './Task';
import Subtask from './Subtask';
import Tag from './Tag';
import Settings from './Settings';

export { List, Task, Subtask, Tag, Settings };

export const models = [List, Task, Subtask, Tag, Settings];

export default models;
