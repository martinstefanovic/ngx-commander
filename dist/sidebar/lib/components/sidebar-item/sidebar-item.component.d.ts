import { EventEmitter, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SidebarService } from '../../common/services/sidebar.service';
import { Subscription } from 'rxjs';
import * as i0 from "@angular/core";
export declare class SidebarItemComponent implements OnInit, OnDestroy {
    private sidebarService;
    private router;
    /**
     * Private
     */
    innerWidth?: number;
    isRouteActive: boolean;
    subscriptions: Subscription[];
    /**
     * Inputs
     */
    isSidebarClosed: boolean;
    item?: any;
    showIcon: boolean;
    /**
     * Outputs
     */
    itemClick: EventEmitter<any>;
    constructor(sidebarService: SidebarService, router: Router);
    ngOnInit(): void;
    ngOnDestroy(): void;
    onClick(event: Event, data: any): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SidebarItemComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SidebarItemComponent, "app-sidebar-item", never, { "isSidebarClosed": { "alias": "isSidebarClosed"; "required": false; }; "item": { "alias": "item"; "required": false; }; "showIcon": { "alias": "showIcon"; "required": false; }; }, { "itemClick": "itemClick"; }, never, never, true, never>;
}
