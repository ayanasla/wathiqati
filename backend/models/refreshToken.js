const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const RefreshToken = sequelize.define('RefreshToken', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      comment: 'Unique refresh token identifier',
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      comment: 'Owner user identifier',
    },
    tokenHash: {
      type: DataTypes.STRING(128),
      allowNull: false,
      unique: true,
      comment: 'SHA-256 hash of the refresh token',
    },
    userAgent: {
      type: DataTypes.STRING(512),
      allowNull: true,
      comment: 'Optional user agent string for session tracking',
    },
    ipAddress: {
      type: DataTypes.STRING(45),
      allowNull: true,
      comment: 'Optional IP address for session tracking',
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
      comment: 'Refresh token expiration timestamp',
    },
    revokedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Timestamp when the token was revoked',
    },
    replacedByTokenId: {
      type: DataTypes.UUID,
      allowNull: true,
      comment: 'Refresh token id that replaced this token',
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },
  }, {
    timestamps: true,
    tableName: 'refreshTokens',
    indexes: [
      { fields: ['userId'] },
      { fields: ['tokenHash'] },
      { fields: ['expiresAt'] },
    ],
  });

  return RefreshToken;
};
