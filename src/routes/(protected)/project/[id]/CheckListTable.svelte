<svelte:options accessors={true} />

<script lang="ts">
    import * as Table from "$lib/components/ui/table/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import * as Popover from "$lib/components/ui/popover/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import { Checkbox } from "$lib/components/ui/checkbox/index.js";
    import { jsPDF } from "jspdf";
    import "jspdf-autotable";
    import type { PageData } from "./$types.d.ts";
    import type { PlanAnalysisTemplateItemAnswerType } from "$lib/db/types.js";
    import { Loader2Icon } from "lucide-svelte";

    export const accessors = true;
    export let data: PageData;

    // TODO: sync this with backend and down to db
    enum ComplianceStatus {
        APPROVED = "approved",
        REJECTED = "rejected",
        NEEDS_MORE_INFORMATION = "needs more information",
        ERROR = "error",
    }

    let selectedStatuses: ComplianceStatus[] = Object.values(ComplianceStatus);
    function addStatus(status: ComplianceStatus) {
        selectedStatuses = [...selectedStatuses, status];
    }
    function removeStatus(status: ComplianceStatus) {
        selectedStatuses = selectedStatuses.filter((s) => s !== status);
    }

    // filter but keep as dict
    $: filteredResults = (data.planAnalysisTemplateItemAnswers ?? [])
        .filter(
            (result) =>
                result.plan_analysis_template_item_answers.status !== null,
        )
        .filter((result) =>
            selectedStatuses.includes(
                result.plan_analysis_template_item_answers
                    .status as ComplianceStatus,
            ),
        );
    $: pendingResults = (data.planAnalysisTemplateItemAnswers ?? []).filter(
        (result) => result.plan_analysis_template_item_answers.status === null,
    );

    // TODO: fix exportToCSV
    // First define the functions
    /* function exportToCSV(data: Array<any> = []) {
        const headers = ['Compliance Status', 'Planning Code Section', 'Comments'];
        const csvContent = [
            headers.join(','),
            ...Object.entries(filteredData).map(([section_id, result]) => [
                getComplianceStatus(result),
                section_id,
                `"${getComments(result).replace(/"/g, '""')}"`
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'checklist_export.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } */

    function formatResult(result: PlanAnalysisTemplateItemAnswerType): any {
        if (result.status === "error") {
            return "(Model Error) " + result.answer;
        }

        return `<b>Comment:</b> ${result.answer}<br><b>Recommendation:</b> ${result.recommendation}`;
    }

    // TODO: fix exportToPDF
    /* function exportToPDF(data: Array<any> = []) {
        const doc = new jsPDF();
        
        const tableData = Object.entries(filteredData).map(([section_id, result]) => [
            getComplianceStatus(result),
            section_id,
            formatCommentsForPDF(result)
        ]);

        doc.setFontSize(18);
        doc.text('San Francisco Planning Code Checklist', 14, 22);

        (doc as any).autoTable({
            startY: 30,
            head: [['Compliance Status', 'Planning Code Section', 'Comments']],
            body: tableData,
            theme: 'striped',
            styles: {
                cellPadding: 3,
                fontSize: 10,
                overflow: 'linebreak',
                cellWidth: 'wrap'
            },
            columnStyles: {
                0: { cellWidth: 40 },
                1: { cellWidth: 40 },
                2: { cellWidth: 'auto' }
            },
            didParseCell: function(data: any) {
                if (data.column.index === 2 && data.row.index > 0) {
                    // Split the text into lines
                    const lines = data.cell.text.split('\n');
                    // Process each line
                    data.cell.text = lines.map((line: string) => {
                        const colonIndex = line.indexOf(':');
                        if (colonIndex !== -1) {
                            return [
                                { text: line.substring(0, colonIndex + 1), bold: true },
                                { text: line.substring(colonIndex + 1) }
                            ];
                        }
                        return line;
                    }).flat();
                }
            }
        });

        doc.save('checklist_export.pdf');
    } */

    // Then export them
    export { exportToCSV, exportToPDF };
</script>

<Table.Root>
    <Table.Header>
        <Table.Row>
            <Table.Head class="w-[100px]">
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger
                        >Compliance Status</DropdownMenu.Trigger
                    >
                    <DropdownMenu.Content>
                        {#each Object.values(ComplianceStatus) as status}
                            {@const checked = selectedStatuses.includes(status)}
                            <div class="flex items-center gap-2">
                                <Checkbox
                                    id={status}
                                    {checked}
                                    onCheckedChange={() =>
                                        checked
                                            ? removeStatus(status)
                                            : addStatus(status)}
                                />
                                <DropdownMenu.Item>{status}</DropdownMenu.Item>
                            </div>
                        {/each}
                    </DropdownMenu.Content>
                </DropdownMenu.Root>
            </Table.Head>
            <Table.Head>Planning Code Section</Table.Head>
            <Table.Head>Comments</Table.Head>
            <Table.Head>Reasoning</Table.Head>
        </Table.Row>
    </Table.Header>
    <Table.Body>
        {#if Object.keys(data).length === 0}
            Pending...
        {/if}
        {#each filteredResults as result}
            <Table.Row>
                <Table.Cell>
                    {result.plan_analysis_template_item_answers.status}
                </Table.Cell>
                <Table.Cell
                    >{result.plan_analysis_template_items.title}</Table.Cell
                >
                <Table.Cell
                    >{@html formatResult(
                        result.plan_analysis_template_item_answers,
                    )}</Table.Cell
                >
                <Table.Cell>
                    <Popover.Root>
                        <Popover.Trigger
                            ><Button variant="outline">
                                AI Reasoning</Button
                            ></Popover.Trigger
                        >
                        <Popover.Content>
                            {result.plan_analysis_template_item_answers
                                .reasoning}
                        </Popover.Content>
                    </Popover.Root>
                </Table.Cell>
            </Table.Row>
        {/each}
        {#each pendingResults as result}
            <Table.Row>
                <Table.Cell>
                    <Loader2Icon class="w-4 h-4 animate-spin" />
                </Table.Cell>
                <Table.Cell
                    >{result.plan_analysis_template_items.title}</Table.Cell
                >
                <Table.Cell>Pending...</Table.Cell>
                <Table.Cell>Pending...</Table.Cell>
            </Table.Row>
        {/each}
    </Table.Body>
</Table.Root>
