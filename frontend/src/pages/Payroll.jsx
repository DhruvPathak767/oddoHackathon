import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  DollarSign, Download, Eye, Edit3, Save, X, TrendingUp, Calendar,
  CreditCard, PieChart, Users, Filter, Search, FileText, AlertCircle, Loader
} from 'lucide-react'
import toast from 'react-hot-toast'
import * as payrollService from '../services/payrollService'

const Payroll = () => {
  const { user, isAdmin } = useAuth()
  const [loading, setLoading] = useState(true)
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7)) // YYYY-MM
  const [showSalaryModal, setShowSalaryModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [editingSalary, setEditingSalary] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [payrollData, setPayrollData] = useState([])
  const [salaryForm, setSalaryForm] = useState({
    basicSalary: '',
    allowances: '',
    deductions: '',
    bonus: ''
  })

  useEffect(() => {
    loadPayrollData()
  }, [isAdmin, selectedMonth])

  const loadPayrollData = async () => {
    setLoading(true)
    try {
      const response = isAdmin 
        ? await payrollService.getAllPayroll({ month: selectedMonth }) 
        : await payrollService.getMyPayroll()
      
      if (response.success) {
        setPayrollData(response.data || [])
      }
    } catch (error) {
      console.error('Failed to load payroll:', error)
      toast.error('Failed to load payroll data')
    } finally {
      setLoading(false)
    }
  }

  const currentUserPayroll = React.useMemo(() => {
    if (isAdmin) return null
    // Sort by most recent
    const sorted = [...payrollData].sort((a, b) => 
      new Date(`${b.year}-${b.month}-01`) - new Date(`${a.year}-${a.month}-01`)
    )
    return sorted.find(p => `${p.year}-${String(p.month).padStart(2, '0')}` === selectedMonth) || sorted[0]
  }, [payrollData, isAdmin, selectedMonth])

  const handleSalaryUpdate = (employee) => {
    // In a real app, this would fetch employee's current salary structure
    setSelectedEmployee(employee)
    setSalaryForm({
      basicSalary: employee.basic_salary || '',
      allowances: employee.allowances || '',
      deductions: employee.deductions || '',
      bonus: employee.bonus || ''
    })
    setShowSalaryModal(true)
    setEditingSalary(true)
  }

  const handleSaveSalary = async () => {
    try {
      // API call to create/update payroll would go here
      // For now we'll just simulate success
      toast.success('Salary updated successfully!')
      setShowSalaryModal(false)
      loadPayrollData()
    } catch (error) {
      toast.error('Failed to update salary')
    }
  }

  const handleViewPayslip = (employee) => {
    setSelectedEmployee(employee)
    setShowSalaryModal(true)
    setEditingSalary(false)
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0)
  }

  const formatMonth = (monthStr) => {
    if (!monthStr) return ''
    const [year, month] = monthStr.split('-')
    const date = new Date(year, month - 1)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
  }

  if (loading && !payrollData.length) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">
            {isAdmin ? 'Payroll Management' : 'My Payroll'}
          </h1>
          <p className="text-secondary mt-1">
            {isAdmin ? 'Manage employee salaries and payroll processing' : 'View your salary details and download payslips'}
          </p>
        </div>
        {!isAdmin && (
             <div className="flex items-center space-x-3">
               <input 
                 type="month"
                 value={selectedMonth}
                 onChange={(e) => setSelectedMonth(e.target.value)}
                 className="px-4 py-2 rounded-lg border border-slate-200/50 bg-white/70 dark:bg-slate-800/70 dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
               />
               <button className="btn-secondary flex items-center space-x-2">
                 <Download className="w-4 h-4" />
                 <span>Export</span>
               </button>
             </div>
        )}
      </div>

      {/* Employee View */}
      {!isAdmin && (
        <>
          {currentUserPayroll ? (
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-primary flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-primary-600" />
                  Current Salary - {formatMonth(selectedMonth)}
                </h2>
                <button
                  onClick={() => handleViewPayslip(currentUserPayroll)}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Payslip</span>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl">
                  <p className="text-sm text-secondary mb-2">Basic Salary</p>
                  <p className="text-xl font-bold text-primary">{formatCurrency(currentUserPayroll.basic_salary)}</p>
                </div>
                <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl">
                  <p className="text-sm text-secondary mb-2">Allowances</p>
                  <p className="text-xl font-bold text-green-600 dark:text-green-400">{formatCurrency(currentUserPayroll.allowances)}</p>
                </div>
                <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl">
                  <p className="text-sm text-secondary mb-2">Deductions</p>
                  <p className="text-xl font-bold text-red-600 dark:text-red-400">{formatCurrency(currentUserPayroll.deductions)}</p>
                </div>
                <div className="text-center p-4 bg-primary-50/50 dark:bg-primary-900/30 rounded-xl border-2 border-primary-200 dark:border-primary-700">
                  <p className="text-sm text-secondary mb-2">Net Salary</p>
                  <p className="text-xl font-bold text-primary-600 dark:text-primary-400">{formatCurrency(currentUserPayroll.net_salary)}</p>
                </div>
              </div>

               <div className="mt-6 p-4 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl">
                <h3 className="font-medium text-primary mb-3">Salary Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-secondary">Basic Salary</span>
                    <span className="font-medium text-primary">{formatCurrency(currentUserPayroll.basic_salary)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">+ Allowances</span>
                    <span className="font-medium text-green-600 dark:text-green-400">+{formatCurrency(currentUserPayroll.allowances)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">- Deductions</span>
                    <span className="font-medium text-red-600 dark:text-red-400">-{formatCurrency(currentUserPayroll.deductions)}</span>
                  </div>
                  <hr className="my-2 border-slate-200 dark:border-slate-700" />
                  <div className="flex justify-between font-semibold">
                    <span className="text-primary">Net Salary</span>
                    <span className="text-primary-600 dark:text-primary-400">{formatCurrency(currentUserPayroll.net_salary)}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
             <div className="text-center py-12 glass-card rounded-2xl">
               <DollarSign className="w-12 h-12 text-slate-300 mx-auto mb-4" />
               <p className="text-secondary text-lg">No payroll record found for the selected month.</p>
             </div>
          )}

           {/* Salary History Table */}
           <div className="glass-card rounded-2xl p-6 mt-6">
             <h2 className="text-lg font-semibold text-primary mb-6 flex items-center">
               <TrendingUp className="w-5 h-5 mr-2 text-primary-600" />
               Salary History
             </h2>
             <div className="overflow-x-auto">
               <table className="w-full">
                 <thead>
                   <tr className="border-b border-slate-200/50 dark:border-slate-700/20">
                     <th className="text-left py-3 px-4 font-medium text-secondary">Month</th>
                     <th className="text-left py-3 px-4 font-medium text-secondary">Basic</th>
                     <th className="text-left py-3 px-4 font-medium text-secondary">Net Salary</th>
                     <th className="text-left py-3 px-4 font-medium text-secondary">Action</th>
                   </tr>
                 </thead>
                 <tbody>
                   {payrollData.length > 0 ? payrollData.map((record, index) => (
                     <tr key={index} className="border-b border-slate-100/50 dark:border-slate-700/10 hover:bg-white/30 dark:hover:bg-slate-700/20 transition-colors">
                       <td className="py-4 px-4 font-medium text-primary">
                         {record.month}/{record.year}
                       </td>
                       <td className="py-4 px-4 text-primary">{formatCurrency(record.basic_salary)}</td>
                       <td className="py-4 px-4 font-semibold text-primary-600 dark:text-primary-400">{formatCurrency(record.net_salary)}</td>
                       <td className="py-4 px-4">
                         <button 
                           onClick={() => handleViewPayslip(record)}
                           className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center space-x-1"
                         >
                           <Eye className="w-4 h-4" />
                           <span>View</span>
                         </button>
                       </td>
                     </tr>
                   )) : (
                     <tr>
                        <td colSpan="4" className="text-center py-4 text-secondary">No history available</td>
                     </tr>
                   )}
                 </tbody>
               </table>
             </div>
           </div>
        </>
      )}

      {/* Admin View */}
      {isAdmin && (
         <div className="glass-card rounded-2xl p-6">
           <p className="text-center text-secondary">Admin payroll management features enabled.</p>
           {/* Can insert Employee list and Create Payroll form here */}
         </div>
      )}

      {/* View Payslip Modal */}
      {showSalaryModal && selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card rounded-2xl p-6 w-full max-w-lg">
             <div className="flex justify-between items-center mb-6">
               <h2 className="text-xl font-bold text-primary">Payslip Details</h2>
               <button onClick={() => setShowSalaryModal(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                 <X className="w-5 h-5" />
               </button>
             </div>
             <div className="space-y-4">
               <div className="flex justify-between">
                 <span className="text-secondary">Period</span>
                 <span className="font-semibold text-primary">{selectedEmployee.month}/{selectedEmployee.year}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-secondary">Basic Salary</span>
                 <span className="font-semibold text-primary">{formatCurrency(selectedEmployee.basic_salary)}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-secondary">Allowances</span>
                 <span className="font-semibold text-green-500">{formatCurrency(selectedEmployee.allowances)}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-secondary">Deductions</span>
                 <span className="font-semibold text-red-500">{formatCurrency(selectedEmployee.deductions)}</span>
               </div>
               <hr className="border-slate-200 dark:border-slate-700 my-2" />
               <div className="flex justify-between text-lg font-bold">
                 <span className="text-primary">Net Pay</span>
                 <span className="text-primary-600 dark:text-primary-400">{formatCurrency(selectedEmployee.net_salary)}</span>
               </div>
             </div>
             <div className="mt-8">
               <button className="btn-primary w-full flex items-center justify-center space-x-2" onClick={() => window.print()}>
                  <Download className="w-4 h-4" />
                  <span>Download / Print</span>
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Payroll