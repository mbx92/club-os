'use strict';

/**
 * ProductCategories is soft-deleted (paranoid). A unique index on
 * (tenantId, name) — declared in the model but never created by a migration —
 * would prevent re-creating a category with the name of a deleted one.
 * Drop it if a database happens to have it; uniqueness per level is
 * enforced by the controller.
 *
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface
      .removeIndex('ProductCategories', 'product_categories_tenant_name_unique')
      .catch(() => {});
  },

  async down() {
    // Intentionally not re-created: it conflicts with soft deletes.
  }
};
