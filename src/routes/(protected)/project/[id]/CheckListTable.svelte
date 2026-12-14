<svelte:options accessors={true} />

<script lang="ts">
    import * as Table from "$lib/components/ui/table/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import * as Popover from "$lib/components/ui/popover/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import { Checkbox } from "$lib/components/ui/checkbox/index.js";
    import type { PageData } from "./$types.d.ts";
    import type { PlanAnalysisTemplateItemAnswerType } from "$lib/db/types.js";
    import { Loader2Icon } from "lucide-svelte";
    import { CircleCheck } from "lucide-svelte";
    import { CircleX } from "lucide-svelte";
    import { CircleAlert } from "lucide-svelte";
    import { CircleOff } from "lucide-svelte";
    import { CircleSlash } from "lucide-svelte";
    import { Bot } from "lucide-svelte";

    export const accessors = true;
    export let data: PageData;

    // TODO: sync this with backend and down to db
    enum ComplianceStatus {
        APPROVED = "approved",
        REJECTED = "rejected",
        NEEDS_MORE_INFORMATION = "needs more information",
        NOT_APPLICABLE = "not applicable",
        ERROR = "error",
    }

    function getComplianceStatusDisplay(status: ComplianceStatus): string {
        switch (status) {
            case ComplianceStatus.APPROVED:
                return "Complies";
            case ComplianceStatus.REJECTED:
                return "Does not comply";
            case ComplianceStatus.NEEDS_MORE_INFORMATION:
                return "Needs info";
            case ComplianceStatus.NOT_APPLICABLE:
                return "N/A";
            case ComplianceStatus.ERROR:
                return "Error";
        }
    }

    // Define the ordering of statuses
    const ComplianceStatusOrder: Record<ComplianceStatus, number> = {
        [ComplianceStatus.REJECTED]: 1,
        [ComplianceStatus.NEEDS_MORE_INFORMATION]: 2,
        [ComplianceStatus.ERROR]: 3,
        [ComplianceStatus.APPROVED]: 4,
        [ComplianceStatus.NOT_APPLICABLE]: 5,
    };

    // Function to compare statuses based on their rank
    function compareComplianceStatus(
        a: ComplianceStatus,
        b: ComplianceStatus,
    ): number {
        return ComplianceStatusOrder[a] - ComplianceStatusOrder[b];
    }

    let selectedStatuses: ComplianceStatus[] = Object.values(ComplianceStatus);
    function addStatus(status: ComplianceStatus) {
        selectedStatuses = [...selectedStatuses, status];
    }
    function removeStatus(status: ComplianceStatus) {
        selectedStatuses = selectedStatuses.filter((s) => s !== status);
    }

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
        )
        .sort((a, b) =>
            compareComplianceStatus(
                a.plan_analysis_template_item_answers
                    .status as ComplianceStatus,
                b.plan_analysis_template_item_answers
                    .status as ComplianceStatus,
            ),
        );

    $: pendingResults = (data.planAnalysisTemplateItemAnswers ?? []).filter(
        (result) => result.plan_analysis_template_item_answers.status === null,
    );

    function formatResult(result: PlanAnalysisTemplateItemAnswerType): any {
        if (result.status === "error") {
            return "(Model Error) " + result.answer;
        }

        return `<b>Comment:</b> ${result.answer}<br><b>Recommendation:</b> ${result.recommendation}`;
    }
</script>

<Table.Root>
    <Table.Header>
        <Table.Row>
            <Table.Head class="w-[100px]">
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger>Status</DropdownMenu.Trigger>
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
            <Table.Head>Subject</Table.Head>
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
                    {@const status =
                        (result.plan_analysis_template_item_answers.status ??
                        ComplianceStatus.ERROR) as ComplianceStatus}
                    <div class="flex items-center gap-2">
                        {#if status === ComplianceStatus.APPROVED}
                            <CircleCheck
                                class="w-4 h-4"
                                color="green"
                                strokeWidth={3}
                            />
                        {:else if status === ComplianceStatus.REJECTED}
                            <CircleX
                                class="w-4 h-4"
                                color="red"
                                strokeWidth={3}
                            />
                        {:else if status === ComplianceStatus.NEEDS_MORE_INFORMATION}
                            <CircleAlert
                                class="w-4 h-4"
                                color="orange"
                                strokeWidth={3}
                            />
                        {:else if status === ComplianceStatus.ERROR}
                            <CircleOff
                                class="w-8 h-8"
                                color="red"
                                strokeWidth={3}
                            />
                        {/if}
                        {#if status === ComplianceStatus.NOT_APPLICABLE}
                            <CircleSlash
                                class="w-4 h-4"
                                color="gray"
                                strokeWidth={3}
                            />
                        {/if}
                        {getComplianceStatusDisplay(status)}
                    </div>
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
                            ><Button
                                variant="outline"
                                class="flex items-center gap-2"
                            >
                                <Bot />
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
