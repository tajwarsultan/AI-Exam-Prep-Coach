import { Fragment, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Listbox, Transition, Menu, Popover } from '@headlessui/react';
import { HiCheck, HiChevronDown, HiCalendar, HiArrowRight } from 'react-icons/hi';
import { DayPicker } from 'react-day-picker';
import { format, isSameDay } from 'date-fns';

// --- Card ---
export const Card = ({ children, className = '', delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className={`glass-card p-8 ${className}`}
    >
        {children}
    </motion.div>
);

// --- Button ---
export const Button = ({ children, onClick, className = '', variant = 'primary', size = 'md', isLoading = false, disabled = false, type = 'button' }) => {
    const variants = {
        primary: 'btn-primary',
        secondary: 'px-6 py-3 rounded-[10px] font-bold bg-white dark:bg-white/5 text-surface-900 dark:text-white border border-surface-200 dark:border-white/10 hover:bg-surface-50 dark:hover:bg-white/10 transition-all duration-300',
        ghost: 'px-4 py-2 rounded-[10px] text-surface-500 hover:text-primary-500 hover:bg-primary-500/5 transition-all duration-300',
        outline: 'px-6 py-3 rounded-[10px] font-bold bg-transparent text-primary-500 border-2 border-primary-500/20 hover:border-primary-500 transition-all duration-300'
    };

    const sizes = {
        sm: 'px-4 py-2 text-xs',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base'
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type={type}
            onClick={onClick}
            disabled={isLoading || disabled}
            className={`${variants[variant]} ${sizes[size]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
        >
            {isLoading ? (
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Processing...</span>
                </div>
            ) : children}
        </motion.button>
    );
};

// --- Input & TextArea ---
export const Input = ({ label, icon, ...props }) => (
    <div className="space-y-2">
        {label && <label className="text-[10px] font-black text-surface-500 uppercase tracking-[0.2em] ml-2">{label}</label>}
        <div className="relative">
            {icon && (
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-surface-400">
                    {icon}
                </div>
            )}
            <input
                {...props}
                className={`w-full ${icon ? 'pl-14' : 'px-6'} py-4 rounded-[10px] outline-none transition-all duration-300 glass border-surface-200 dark:border-white/5 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 dark:bg-white/5 text-surface-900 dark:text-white placeholder:text-surface-400`}
            />
        </div>
    </div>
);

export const SegmentedDateInput = ({ label, value, onChange, disabled }) => {
    // Value is expected to be yyyy-mm-dd
    const [year, month, day] = value ? value.split('-') : ['', '', ''];

    const handleChange = (part, val) => {
        const newDate = {
            year: year === '0000' ? '' : year,
            month: month === '00' ? '' : month,
            day: day === '00' ? '' : day,
            [part]: val
        };

        // Simple numeric cleanup
        newDate[part] = val.replace(/\D/g, '').slice(0, part === 'year' ? 4 : 2);

        // Construct YYYY-MM-DD for the state
        const formatted = `${(newDate.year || '0000').padStart(4, '0')}-${(newDate.month || '00').padStart(2, '0')}-${(newDate.day || '00').padStart(2, '0')}`;
        onChange(formatted);
    };

    const isComplete = day && month && year && day !== '00' && month !== '00' && year !== '0000';

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
                {label && <label className="text-[10px] font-black text-surface-500 uppercase tracking-[0.2em]">{label}</label>}
                {isComplete && (
                    <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-[10px] font-black text-primary-500 uppercase tracking-widest"
                    >
                        <HiCheck className="w-3 h-3" />
                        Date Locked
                    </motion.div>
                )}
            </div>

            <div className="grid grid-cols-3 gap-6">
                {[
                    { id: 'day', label: 'Day', placeholder: 'DD', val: day === '00' ? '' : day, max: 2 },
                    { id: 'month', label: 'Month', placeholder: 'MM', val: month === '00' ? '' : month, max: 2 },
                    { id: 'year', label: 'Year', placeholder: 'YYYY', val: year === '0000' ? '' : year, max: 4 }
                ].map((input) => (
                    <div key={input.id} className="relative group/input">
                        <input
                            type="text"
                            placeholder={input.placeholder}
                            value={input.val}
                            onChange={(e) => handleChange(input.id, e.target.value)}
                            disabled={disabled}
                            maxLength={input.max}
                            className="w-full text-center px-4 py-6 rounded-[10px] glass border-surface-200 dark:border-white/5 focus:border-primary-500 outline-none text-2xl font-black tracking-[0.2em] bg-white/50 dark:bg-white/5 dark:text-white transition-all duration-300 group-hover/input:border-primary-500/30"
                        />
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-surface-50 dark:bg-surface-900 rounded-full text-[7px] font-black text-surface-400 uppercase tracking-tighter opacity-100 border border-surface-200 dark:border-white/10">
                            {input.label}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center gap-2">
                <div className="h-1 w-8 rounded-full bg-primary-500/10 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: isComplete ? '100%' : (day && day !== '00' ? '33%' : '0%') }}
                        className="h-full bg-primary-500"
                    />
                </div>
                <div className="h-1 w-8 rounded-full bg-primary-500/10 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: isComplete ? '100%' : (month && month !== '00' ? '100%' : '0%') }}
                        className="h-full bg-primary-500"
                    />
                </div>
                <div className="h-1 w-8 rounded-full bg-primary-500/10 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: isComplete ? '100%' : '0%' }}
                        className="h-full bg-primary-500"
                    />
                </div>
            </div>
        </div>
    );
};

// --- Tactical Date Range Picker ---
export const DateRangePicker = ({ label, range, onChange, disabled }) => {
    return (
        <div className="space-y-4 w-full">
            {label && <label className="text-[10px] font-black text-surface-500 uppercase tracking-[0.2em] ml-2">{label}</label>}
            <Popover className="relative">
                <Popover.Button
                    disabled={disabled}
                    className="w-full flex items-center justify-between px-6 py-5 rounded-[10px] glass border-surface-200 dark:border-white/5 focus:border-primary-500 outline-none text-surface-900 dark:text-white transition-all duration-300 hover:border-primary-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-2 rounded-[10px] bg-primary-500/10 text-primary-500 group-hover:scale-110 transition-transform">
                            <HiCalendar className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-[10px] font-black uppercase text-surface-400 opacity-60">Study Window</span>
                            <div className="flex items-center gap-3 font-bold tracking-tight">
                                <span>{range?.from ? format(range.from, 'dd MMM yyyy') : 'Start Date'}</span>
                                <HiArrowRight className="w-3 h-3 text-surface-400" />
                                <span>{range?.to ? format(range.to, 'dd MMM yyyy') : 'Exam date'}</span>
                            </div>
                        </div>
                    </div>
                    <HiChevronDown className="w-5 h-5 text-surface-400" />
                </Popover.Button>

                <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0 translate-y-1"
                    enterTo="opacity-100 translate-y-0"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100 translate-y-0"
                    leaveTo="opacity-0 translate-y-1"
                >
                    <Popover.Panel className="absolute z-50 mt-4 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-0">
                        {({ close }) => (
                            <div className="overflow-hidden rounded-[10px] glass p-4 shadow-2xl dark:bg-surface-900/95 border border-white/10">
                                <DayPicker
                                    mode="range"
                                    selected={range}
                                    onSelect={onChange}
                                    disabled={disabled}
                                    modifiers={{
                                        today: new Date()
                                    }}
                                    modifiersClassNames={{
                                        today: 'font-bold text-primary-500'
                                    }}
                                    styles={{
                                        months: { display: 'flex', flexDirection: 'row', gap: '2rem' },
                                        caption: { display: 'flex', justifyContent: 'center', padding: '0.5rem', position: 'relative', alignItems: 'center' },
                                        caption_label: { fontSize: '0.875rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' },
                                        nav: { display: 'flex', alignItems: 'center', gap: '1rem' },
                                        nav_button: { padding: '5px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' },
                                        head_cell: { fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', paddingBottom: '10px' },
                                        cell: { padding: '2px' },
                                        day: { width: '40px', height: '40px', borderRadius: '10px', transition: 'all 0.3s' },
                                        day_selected: { background: 'var(--primary-gradient)', color: 'white!important', boxShadow: '0 10px 15px -3px rgba(139, 92, 246, 0.4)' },
                                        day_range_middle: { background: 'rgba(139, 92, 246, 0.1)', color: 'inherit' },
                                        day_today: { color: '#8b5cf6' }
                                    }}
                                />
                                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between px-2">
                                    <div className="text-[10px] font-black uppercase text-surface-400 tracking-widest">
                                        {range?.from && range?.to ? (
                                            `${Math.ceil((range.to - range.from) / (1000 * 60 * 60 * 24))} Days Operations`
                                        ) : 'Awaiting Selection'}
                                    </div>
                                    <Button size="sm" onClick={() => close()} className="!rounded-xl !px-4 !py-2 !text-[9px]">Lock Range</Button>
                                </div>
                            </div>
                        )}
                    </Popover.Panel>
                </Transition>
            </Popover>
        </div>
    );
};

export const TextArea = ({ label, ...props }) => (
    <div className="space-y-2">
        {label && <label className="text-[10px] font-black text-surface-500 uppercase tracking-[0.2em] ml-2">{label}</label>}
        <textarea
            {...props}
            className="w-full px-6 py-4 rounded-[10px] outline-none transition-all duration-300 glass border-surface-200 dark:border-white/5 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 dark:bg-white/5 text-surface-900 dark:text-white placeholder:text-surface-400 min-h-[150px] resize-none"
        />
    </div>
);

// --- Select (Custom Listbox) ---
export const Select = ({ label, options, value, onChange }) => (
    <div className="space-y-2 w-full">
        {label && <label className="text-[10px] font-black text-surface-500 uppercase tracking-[0.2em] ml-2">{label}</label>}
        <Listbox value={value} onChange={onChange}>
            <div className="relative">
                <Listbox.Button className="relative w-full px-6 py-4 text-left rounded-[10px] glass border-surface-200 dark:border-white/5 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/5 dark:bg-white/5 text-surface-900 dark:text-white cursor-pointer transition-all duration-300">
                    <span className="block truncate font-bold uppercase tracking-tight">
                        {options.find(o => o.value === value)?.label || 'Select option'}
                    </span>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                        <HiChevronDown className="h-5 w-5 text-surface-400" aria-hidden="true" />
                    </span>
                </Listbox.Button>
                <Transition
                    as={Fragment}
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <Listbox.Options className="absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded-[10px] glass dark:bg-surface-900/95 p-2 shadow-2xl focus:outline-none">
                        {options.map((option, idx) => (
                            <Listbox.Option
                                key={idx}
                                className={({ active }) =>
                                    `relative cursor-pointer select-none py-3 px-6 rounded-[10px] transition-all ${active ? 'bg-primary-500 text-white' : 'text-surface-900 dark:text-surface-300'
                                    }`
                                }
                                value={option.value}
                            >
                                {({ selected }) => (
                                    <div className="flex items-center justify-between">
                                        <span className={`block truncate font-bold uppercase tracking-tight ${selected ? 'opacity-100' : 'opacity-80'}`}>
                                            {option.label}
                                        </span>
                                        {selected && (
                                            <span className="flex items-center">
                                                <HiCheck className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                        )}
                                    </div>
                                )}
                            </Listbox.Option>
                        ))}
                    </Listbox.Options>
                </Transition>
            </div>
        </Listbox>
    </div>
);

// --- Dropdown Menu ---
export const DropdownMenu = ({ trigger, items }) => (
    <Menu as="div" className="relative">
        <Menu.Button as={Fragment}>
            {trigger}
        </Menu.Button>
        <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
        >
            <Menu.Items className="absolute right-0 mt-3 w-56 origin-top-right rounded-[10px] glass dark:bg-surface-900/95 p-2 shadow-2xl focus:outline-none z-50">
                {items.map((item, idx) => (
                    <Menu.Item key={idx}>
                        {({ active }) => (
                            <button
                                onClick={item.onClick}
                                className={`${active ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-surface-700 dark:text-surface-300'
                                    } group flex w-full items-center justify-between rounded-[10px] px-4 py-3 text-sm font-bold transition-all`}
                            >
                                <div className="flex items-center gap-3">
                                    {item.icon && <span>{item.icon}</span>}
                                    {item.label}
                                </div>
                                {item.active && <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                            </button>
                        )}
                    </Menu.Item>
                ))}
            </Menu.Items>
        </Transition>
    </Menu>
);

// --- Badge ---
export const Badge = ({ children, variant = 'primary' }) => {
    const variants = {
        primary: 'bg-primary-500/10 text-primary-600 dark:text-primary-400',
        accent: 'bg-accent-500/10 text-accent-600 dark:text-accent-400',
        surface: 'bg-surface-500/10 text-surface-600 dark:text-surface-400',
        green: 'bg-green-500/10 text-green-600 dark:text-green-400',
        amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
    };

    return (
        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest leading-none ${variants[variant]}`}>
            {children}
        </span>
    );
};

// --- Gradient Text ---
export const GradientText = ({ children, className = '' }) => (
    <span className={`text-gradient ${className}`}>
        {children}
    </span>
);
