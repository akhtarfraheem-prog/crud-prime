import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { Calendar } from 'primereact/calendar';
import { InputNumber } from 'primereact/inputnumber';
import {
  getAllEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from '../services/employeeService';

const EmployeeDashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [employeeDialog, setEmployeeDialog] = useState(false);
  const [employee, setEmployee] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const toast = useRef(null);

  const emptyEmployee = {
    id: null,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    salary: null,
    joinDate: null
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const response = await getAllEmployees();
      if (response.success) {
        setEmployees(response.data);
      }
    } catch (error) {
      toast.current.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to load employees',
        life: 3000
      });
    } finally {
      setLoading(false);
    }
  };

  const openNew = () => {
    setEmployee(emptyEmployee);
    setSubmitted(false);
    setEmployeeDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setEmployeeDialog(false);
  };

  const saveEmployee = async () => {
    setSubmitted(true);

    if (employee.firstName.trim() && employee.lastName.trim() && employee.email.trim()) {
      try {
        let response;
        const employeeData = {
          ...employee,
          joinDate: employee.joinDate ? new Date(employee.joinDate).toISOString().split('T')[0] : null
        };

        if (employee.id) {
          // Update existing employee
          response = await updateEmployee(employee.id, employeeData);
          toast.current.show({
            severity: 'success',
            summary: 'Success',
            detail: 'Employee updated successfully',
            life: 3000
          });
        } else {
          // Create new employee
          response = await createEmployee(employeeData);
          toast.current.show({
            severity: 'success',
            summary: 'Success',
            detail: 'Employee created successfully',
            life: 3000
          });
        }

        loadEmployees();
        setEmployeeDialog(false);
        setEmployee(emptyEmployee);
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to save employee';
        toast.current.show({
          severity: 'error',
          summary: 'Error',
          detail: errorMessage,
          life: 3000
        });
      }
    }
  };

  const editEmployee = (employee) => {
    setEmployee({
      ...employee,
      joinDate: employee.joinDate ? new Date(employee.joinDate) : null
    });
    setEmployeeDialog(true);
  };

  const confirmDeleteEmployee = (employee) => {
    confirmDialog({
      message: `Are you sure you want to delete ${employee.firstName} ${employee.lastName}?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => handleDeleteEmployee(employee.id),
      reject: () => {}
    });
  };

  const handleDeleteEmployee = async (id) => {
    try {
      await deleteEmployee(id);
      toast.current.show({
        severity: 'success',
        summary: 'Success',
        detail: 'Employee deleted successfully',
        life: 3000
      });
      loadEmployees();
    } catch (error) {
      toast.current.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to delete employee',
        life: 3000
      });
    }
  };

  const onInputChange = (e, name) => {
    const val = (e.target && e.target.value) || '';
    let _employee = { ...employee };
    _employee[`${name}`] = val;
    setEmployee(_employee);
  };

  const onNumberChange = (e, name) => {
    const val = e.value || null;
    let _employee = { ...employee };
    _employee[`${name}`] = val;
    setEmployee(_employee);
  };

  const onDateChange = (e, name) => {
    const val = e.value || null;
    let _employee = { ...employee };
    _employee[`${name}`] = val;
    setEmployee(_employee);
  };

  const leftToolbarTemplate = () => {
    return (
      <React.Fragment>
        <Button
          label="New Employee"
          icon="pi pi-plus"
          className="p-button-success"
          onClick={openNew}
        />
      </React.Fragment>
    );
  };

  const rightToolbarTemplate = () => {
    return (
      <React.Fragment>
        <Button
          label="Refresh"
          icon="pi pi-refresh"
          className="p-button-help"
          onClick={loadEmployees}
        />
      </React.Fragment>
    );
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <div className="action-buttons">
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-success"
          onClick={() => editEmployee(rowData)}
          tooltip="Edit"
          tooltipOptions={{ position: 'top' }}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-danger"
          onClick={() => confirmDeleteEmployee(rowData)}
          tooltip="Delete"
          tooltipOptions={{ position: 'top' }}
        />
      </div>
    );
  };

  const salaryBodyTemplate = (rowData) => {
    return rowData.salary ? `$${parseFloat(rowData.salary).toLocaleString()}` : '-';
  };

  const dateBodyTemplate = (rowData) => {
    if (!rowData.joinDate) return '-';
    const date = new Date(rowData.joinDate);
    return date.toLocaleDateString();
  };

  const employeeDialogFooter = (
    <React.Fragment>
      <Button
        label="Cancel"
        icon="pi pi-times"
        className="p-button-text"
        onClick={hideDialog}
      />
      <Button label="Save" icon="pi pi-check" onClick={saveEmployee} />
    </React.Fragment>
  );

  return (
    <div className="employee-dashboard">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="dashboard-header">
        <h1>
          <i className="pi pi-users" style={{ marginRight: '10px' }}></i>
          Employee Management Dashboard
        </h1>
        <p>Manage your employee records with ease</p>
      </div>

      <div className="datatable-container">
        <Toolbar
          className="mb-4"
          left={leftToolbarTemplate}
          right={rightToolbarTemplate}
        />

        <DataTable
          value={employees}
          loading={loading}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          dataKey="id"
          emptyMessage="No employees found"
          responsiveLayout="scroll"
          stripedRows
          showGridlines
        >
          <Column field="id" header="ID" sortable style={{ width: '5%' }} />
          <Column
            field="firstName"
            header="First Name"
            sortable
            style={{ width: '12%' }}
          />
          <Column
            field="lastName"
            header="Last Name"
            sortable
            style={{ width: '12%' }}
          />
          <Column
            field="email"
            header="Email"
            sortable
            style={{ width: '18%' }}
          />
          <Column field="phone" header="Phone" style={{ width: '12%' }} />
          <Column
            field="department"
            header="Department"
            sortable
            style={{ width: '12%' }}
          />
          <Column
            field="position"
            header="Position"
            sortable
            style={{ width: '12%' }}
          />
          <Column
            field="salary"
            header="Salary"
            body={salaryBodyTemplate}
            sortable
            style={{ width: '10%' }}
          />
          <Column
            field="joinDate"
            header="Join Date"
            body={dateBodyTemplate}
            sortable
            style={{ width: '10%' }}
          />
          <Column
            body={actionBodyTemplate}
            exportable={false}
            style={{ width: '10%' }}
            header="Actions"
          />
        </DataTable>
      </div>

      <Dialog
        visible={employeeDialog}
        style={{ width: '600px' }}
        header={employee?.id ? 'Edit Employee' : 'New Employee'}
        modal
        className="p-fluid"
        footer={employeeDialogFooter}
        onHide={hideDialog}
      >
        <div className="p-field">
          <label htmlFor="firstName">
            First Name <span style={{ color: 'red' }}>*</span>
          </label>
          <InputText
            id="firstName"
            value={employee?.firstName || ''}
            onChange={(e) => onInputChange(e, 'firstName')}
            required
            autoFocus
            className={submitted && !employee?.firstName ? 'p-invalid' : ''}
          />
          {submitted && !employee?.firstName && (
            <small className="p-error">First name is required.</small>
          )}
        </div>

        <div className="p-field">
          <label htmlFor="lastName">
            Last Name <span style={{ color: 'red' }}>*</span>
          </label>
          <InputText
            id="lastName"
            value={employee?.lastName || ''}
            onChange={(e) => onInputChange(e, 'lastName')}
            required
            className={submitted && !employee?.lastName ? 'p-invalid' : ''}
          />
          {submitted && !employee?.lastName && (
            <small className="p-error">Last name is required.</small>
          )}
        </div>

        <div className="p-field">
          <label htmlFor="email">
            Email <span style={{ color: 'red' }}>*</span>
          </label>
          <InputText
            id="email"
            value={employee?.email || ''}
            onChange={(e) => onInputChange(e, 'email')}
            required
            type="email"
            className={submitted && !employee?.email ? 'p-invalid' : ''}
          />
          {submitted && !employee?.email && (
            <small className="p-error">Email is required.</small>
          )}
        </div>

        <div className="p-field">
          <label htmlFor="phone">Phone</label>
          <InputText
            id="phone"
            value={employee?.phone || ''}
            onChange={(e) => onInputChange(e, 'phone')}
          />
        </div>

        <div className="p-field">
          <label htmlFor="department">Department</label>
          <InputText
            id="department"
            value={employee?.department || ''}
            onChange={(e) => onInputChange(e, 'department')}
          />
        </div>

        <div className="p-field">
          <label htmlFor="position">Position</label>
          <InputText
            id="position"
            value={employee?.position || ''}
            onChange={(e) => onInputChange(e, 'position')}
          />
        </div>

        <div className="p-field">
          <label htmlFor="salary">Salary</label>
          <InputNumber
            id="salary"
            value={employee?.salary}
            onValueChange={(e) => onNumberChange(e, 'salary')}
            mode="currency"
            currency="USD"
            locale="en-US"
          />
        </div>

        <div className="p-field">
          <label htmlFor="joinDate">Join Date</label>
          <Calendar
            id="joinDate"
            value={employee?.joinDate}
            onChange={(e) => onDateChange(e, 'joinDate')}
            dateFormat="yy-mm-dd"
            showIcon
          />
        </div>
      </Dialog>
    </div>
  );
};

export default EmployeeDashboard;
