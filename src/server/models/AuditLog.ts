import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditLog extends Document {
  user?: string;
  userName?: string;
  action: string;
  entity: string;
  entityId?: string;
  metadata?: any;
  timestamp: Date;
  ip?: string;
}

const AuditLogSchema: Schema = new Schema<IAuditLog>(
  {
    user: { type: String, default: 'System' },
    userName: { type: String, default: 'System User' },
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: { type: String, default: '' },
    metadata: { type: Schema.Types.Mixed },
    timestamp: { type: Date, default: Date.now },
    ip: { type: String, default: '127.0.0.1' },
  },
  { timestamps: true }
);

export default mongoose.models.AuditLog || mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
