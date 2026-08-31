/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { Metric, QueryFormMetric } from '@superset-ui/core';
import { ColumnMeta } from '@superset-ui/chart-controls';
import { Datasource } from 'src/explore/types';
import { ISaveableDatasource } from 'src/SqlLab/components/SaveDatasetModal';
import AdhocMetricOption from './AdhocMetricOption';
import AdhocMetric from './AdhocMetric';
import { savedMetricType as SavedMetricTypeDef } from './types';

export type MetricValueType =
  | AdhocMetric
  | SavedMetricTypeDef
  | Metric
  | QueryFormMetric;

interface MetricDefinitionValueProps {
  option: MetricValueType;
  index: number;
  onMetricEdit: (newMetric: Metric, oldMetric: Metric) => void;
  onRemoveMetric?: (index: number) => void;
  onMoveLabel?: (dragIndex: number, hoverIndex: number) => void;
  onDropLabel?: () => void;
  columns?: ColumnMeta[];
  savedMetrics?: SavedMetricTypeDef[];
  savedMetricsOptions?: SavedMetricTypeDef[];
  multi?: boolean;
  datasource?: Datasource & ISaveableDatasource;
  datasourceWarningMessage?: string;
  type?: string;
}

export default function MetricDefinitionValue({
  option,
  onMetricEdit,
  onRemoveMetric,
  columns,
  savedMetrics,
  savedMetricsOptions,
  datasource,
  onMoveLabel,
  onDropLabel,
  index,
  type,
  multi,
  datasourceWarningMessage,
}: MetricDefinitionValueProps) {
  const getSavedMetricByName = (metricName: string) =>
    savedMetrics?.find(metric => metric.metric_name === metricName);

  let savedMetric: SavedMetricTypeDef | undefined;
  if (typeof option === 'string') {
    savedMetric = getSavedMetricByName(option);
  } else if ('metric_name' in option && option.metric_name) {
    savedMetric = option;
  }

  if (option instanceof AdhocMetric || savedMetric) {
    const adhocMetric =
      option instanceof AdhocMetric ? option : new AdhocMetric({});

    const metricOptionProps = {
      onMetricEdit,
      onRemoveMetric,
      columns,
      savedMetricsOptions,
      datasource,
      adhocMetric,
      onMoveLabel,
      onDropLabel,
      index,
      savedMetric,
      type,
      multi,
      datasourceWarningMessage,
    };

    return <AdhocMetricOption {...metricOptionProps} />;
  }
  return null;
}
