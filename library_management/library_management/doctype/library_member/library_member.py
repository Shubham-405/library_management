# Copyright (c) 2026, shubham and contributors
# For license information, please see license.txt

# import frappe
import frappe
from frappe.model.document import Document

class LibraryMember(Document):

    def validate(self):
        frappe.msgprint("Validate Event Triggered")

        # Automatically create full name
        if self.first_name and self.last_name:
            self.full_name = f"{self.first_name} {self.last_name}"

    def before_save(self):
        frappe.msgprint("Before Save Event Triggered")

    def after_insert(self):
        frappe.msgprint("New Library Member Created Successfully")
