import { Model } from '@nozbe/watermelondb';
import { tableSchema } from '@nozbe/watermelondb';

export const noteSchema = tableSchema({
  name: 'notes',
  columns: [
    { name: 'title', type: 'string' },
    { name: 'body', type: 'string' },
    { name: 'color', type: 'string' },
    { name: 'category', type: 'string' },
    { name: 'is_pinned', type: 'boolean' },
    { name: 'is_archived', type: 'boolean' },
    { name: 'user_id', type: 'string' },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});

export class NoteModel extends Model {
  static table = 'notes';
  static associations = {};

  get title(): string { return this._getRaw('title') as string; }
  get body(): string { return this._getRaw('body') as string; }
  get color(): string { return this._getRaw('color') as string; }
  get category(): string { return this._getRaw('category') as string; }
  get isPinned(): boolean { return this._getRaw('is_pinned') as boolean; }
  get isArchived(): boolean { return this._getRaw('is_archived') as boolean; }
  get userId(): string { return this._getRaw('user_id') as string; }
  get createdAt(): Date { return new Date(this._getRaw('created_at') as number); }
  get updatedAt(): Date { return new Date(this._getRaw('updated_at') as number); }
}